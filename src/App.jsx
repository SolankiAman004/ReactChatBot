import { useState } from "react";
import ChatContainer from "./components/ChatContainer";

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [selectedValue, setSelectedValue] = useState("googleai"); // default assistant

  const [assistant, setAssistant] = useState(null); // ✅ starts as null

  function addMessage(message) {
    setMessages((prev) => [...prev, message]);
  }

  function updateLastMessageContent(chunkText) {
    setMessages((prevMessages) =>
      prevMessages.map((msg, index) =>
        index === prevMessages.length - 1
          ? { ...msg, content: msg.content + chunkText }
          : msg
      )
    );
  }

  async function handleSendMessage(content) {
    if (!assistant) {
      addMessage({
        content: "⚠️ Please select an AI model first.",
        role: "system",
      });
      return;
    }

    addMessage({ content, role: "user" });
    setIsLoading(true);

    try {
      const stream = await assistant.chatStream(content, messages); // ✅ now safe
      let firstChunk = true;

      for await (const chunk of stream) {
        const text = chunk?.text || chunk;

        if (firstChunk) {
          firstChunk = false;
          addMessage({ content: "", role: "assistant" });
          setIsLoading(false);
          setIsStreaming(true);
        }

        updateLastMessageContent(text);
      }

      setIsStreaming(false);
    } catch (err) {
      console.error("❌ Streaming error:", err);
      addMessage({
        content: "❌ Something went wrong.",
        role: "system",
      });

      setIsLoading(false);
      setIsStreaming(false);
    }
  }

  

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Chat UI */}
      <ChatContainer
        messages={messages}
        onSendMessage={handleSendMessage}
        assistant={assistant}
        selectedValue={selectedValue}
        setSelectedValue={setSelectedValue}
        onAssistantChange={setAssistant}
      />
    </div>
  );
}

export default App;
