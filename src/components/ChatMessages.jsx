import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

const ChatMessages = ({ messages }) => {

  const messagesEndRef = useRef(null);

   // Auto-scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


   // Filter out empty messages
  const filteredMessages = messages.filter(
    (msg) => msg.content && msg.content.trim() !== ""
  );


  return (
    <div className="flex flex-col space-y-2 overflow-y-auto h-full p-2">
      {filteredMessages.map((msg, index)  => (
        <MessageBubble
          key={index}
          role={msg.role === "user" ? "user" : "bot"}
          content={
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");

                    return !inline && match ? (
                      <SyntaxHighlighter
                        language={match[1]}
                        PreTag="div"
                        showLineNumbers
                        {...props}
                        customStyle={{
                          padding: "16px",
                          borderRadius: "12px",
                          fontSize: "16px",
                          color: "red",
                          lineHeight: "20px",
                        }}
                      >
                        {String(children).replace(/\n$/, "")}
                      </SyntaxHighlighter>
                    ) : (
                      <code className="bg-gray-200 px-1 py-0.5 rounded text-red-600">
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {msg.content}
              </ReactMarkdown>
            </div>
          }
        />
      ))}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;
