import { GoogleGenerativeAI } from "@google/generative-ai";

export class Assistant {
  #model;

  constructor(model = "gemini-2.0-flash") {
    const genAI = new GoogleGenerativeAI(
      import.meta.env.VITE_GOOGLE_AI_API_KEY
    );

    this.#model = genAI.getGenerativeModel({ model });
    console.log("Model instance:", this.#model);
  }

  async *chatStream(message) {
  if (!message || message.trim().length === 0) {
    yield "⚠️ Please type something so I can help you.";
    return;
  }

  try {
    const result = await this.#model.generateContentStream({
      contents: [
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],
    });

    for await (const chunk of result.stream) {
      const text = chunk.text();
      if (text) yield text;
    }
  } catch (err) {
    console.error("Gemini error:", err);

    // Friendly message for user
    yield "⚠️ Oops! Something went wrong while generating a response. Please try again.";
  }
}

}
