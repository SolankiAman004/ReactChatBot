// services/openai.js
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPEN_AI_API_KEY,
  dangerouslyAllowBrowser: true
});

export class Assistant {
  constructor(model = "gpt-4.1-mini") {
    this.model = model;
  }

  async chat(message) {
    const response = await client.chat.completions.create({
      model: this.model,
      messages: [{ role: "user", content: message }]
    });

    return response.choices[0].message.content;
  }

  async *chatStream(content, history) {
    try {
      // STREAM REQUEST
      const stream = await client.chat.completions.create({
        model: this.model,
        messages: [...history, { role: "user", content }],
        stream: true
      });

      // STREAM LOOP
      for await (const chunk of stream) {
        const text = chunk.choices?.[0]?.delta?.content || "";
        if (text) yield text;
      }
    } catch (error) {
      console.error("Streaming error:", error);
      throw error;
    }
  }
}
