import React, { useState } from "react";
import { Send, Mic, Paperclip, Loader2 } from "lucide-react";
import TextareaAutosize from "react-textarea-autosize";
import { AssistantModel } from "./Assistant/AssistantModel";

const MessageInput = ({ onSendMessage, loading = false, onAssistantChange }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const text = message.trim();
    if (!text || loading) return;
    onSendMessage(text);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full px-6 pb-6 bg-white">
      <div className="flex items-center gap-3 w-full mt-3 bg-white border border-gray-300 rounded-3xl py-2 px-4 shadow-sm relative">

        {/* Attachment */}
        <button disabled={loading} className="p-2 rounded-full hover:bg-gray-100 transition">
          <Paperclip size={20} className="text-gray-600" />
        </button>

        {/* Text Input */}
        <div className="relative flex-1">
          {!message && (
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              Type something....
            </span>
          )}

          <TextareaAutosize
            minRows={1}
            maxRows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            className="w-full bg-transparent text-gray-700 pl-1 pr-1 py-1 resize-none outline-none"
          />
        </div>

        {/* INLINE MODEL DROPDOWN (Groq Style) */}
        <div className="px-2 py-1">
         <AssistantModel onAssistantChange={onAssistantChange} />
        </div>

        {/* Mic */}
        <button disabled={loading} className="p-2 rounded-full bg-white border hover:bg-gray-100 transition">
          <Mic size={20} className="text-gray-600" />
        </button>

        {/* Send */}
        <button
          onClick={handleSend}
          disabled={message.trim() === "" || loading}
          className={
            message.trim() === "" || loading
              ? "p-3 rounded-full bg-gray-200 text-gray-500 cursor-not-allowed"
              : "p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white"
          }
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send size={18} />}
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
