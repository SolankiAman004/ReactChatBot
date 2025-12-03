import React, { useRef, useEffect, useState } from "react";
import ChatMessages from "./ChatMessages";
import MessageInput from "./MessageInput";
import Loader from "../components/Loader";


const ChatContainer = ({
  assistant,                
  messages,                 
  onSendMessage,            
  selectedValue,            
  setSelectedValue,
  onAssistantChange             
}) =>
  
  {
  const messagesEndRef = useRef(null);
  const [loading, setLoading] = useState(false);

  // Auto-scroll to the latest message whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handles sending a message
  const handleSendMessage = async (text) => {
    if (!text || text.trim() === "" || !assistant) return;

    setLoading(true);
    try {
      await onSendMessage(text); // delegate actual sending to parent
    } catch (err) {
      console.error("Error sending message:", err);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="max-w-3xl mx-auto h-screen flex flex-col bg-white shadow-xl rounded-xl mt-4">
      {/* Header */}
      <div className="p-4 bg-indigo-600 text-white flex items-center gap-3 rounded-t-xl">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
          className="w-10 h-10 rounded-full border-2 border-white"
        />
        <div>
          <h2 className="text-lg font-semibold">AI Chatbot</h2>
          <p className="text-sm text-indigo-100">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        <ChatMessages messages={messages} />
        {loading && (
          <div className="flex justify-center mt-2">
            <Loader />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input + Assistant Selector */}
      <div className="p-1 mt-3 flex flex-col gap-2">

        {/* Message input */}
        <MessageInput
          onSendMessage={handleSendMessage}
          loading={loading}
          selectedValue={selectedValue}
          setSelectedValue={setSelectedValue}
          onAssistantChange={onAssistantChange}
        />
      </div>
    </div>
  );
};

export default ChatContainer;
