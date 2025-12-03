export class Assistant {
  constructor(model = "llama-3.1-8b-instant") {   // free model
    this.model = model;
    this.apiKey = import.meta.env.VITE_GROQ_API_KEY;
  }

  async chat(message) {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: [{ role: "user", content: message }],
        }),
      }
    );

    const data = await response.json();
    return data.choices[0].message.content;
  }

  async *chatStream(content, history = []) {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: [...history, { role: "user", content }],
          stream: true,
        }),
      }
    );

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);

      const lines = chunk
        .split("\n")
        .filter((line) => line.trim().startsWith("data: "));

      for (const line of lines) {
        const jsonStr = line.replace("data: ", "").trim();
        if (jsonStr === "[DONE]") continue;

        const json = JSON.parse(jsonStr);
        const text = json.choices?.[0]?.delta?.content || "";
        if (text) yield text;
      }
    }
  }
}
