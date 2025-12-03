import React, { useEffect, useState, useRef } from "react";
import { Assistant as GoogleAssistant } from "../../assistants/googleai";
import { Assistant as OpenAIAssistant } from "../../assistants/openai";
import { Assistant as GroqAssistant } from "../../assistants/groqai";

const assistantMap = {
  googleai: GoogleAssistant,
  openai: OpenAIAssistant,
  groq: GroqAssistant,
};

export const AssistantModel = ({ onAssistantChange }) => {
  const [value, setValue] = useState("googleai");
  const instancesRef = useRef({}); // cache instances

  useEffect(() => {
    const AssistantClass = assistantMap[value];
    if (!AssistantClass) {
      console.error(`Unknown assistant: ${value}`);
      return;
    }

    // reuse instance if already created
    if (!instancesRef.current[value]) {
      instancesRef.current[value] = new AssistantClass();
    }

    const instance = instancesRef.current[value];

    if (typeof onAssistantChange === "function") {
      onAssistantChange(instance);
    } else {
      console.warn("AssistantModel: onAssistantChange not provided");
    }
  }, [value, onAssistantChange]);

  return (
    <div className="flex flex-col gap-2 w-full max-w-sm">
      <select
        className="w-full p-3 rounded-xl border border-gray-300 bg-white shadow-sm 
                   focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-gray-800"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <option value="googleai">Google AI</option>
        <option value="openai">OpenAI</option>
        <option value="groq">Groq (Free Ultra-Fast)</option>
      </select>
    </div>
  );
};
