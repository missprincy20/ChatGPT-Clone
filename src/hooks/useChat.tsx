import { useState } from "react";
import type { Message } from "../types";
import { getChatResponse } from "../api/chat";
import { speak } from "../utils/speach"; 

export default function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState("llama-3.3-70b-versatile");

  const sendMessage = async (message?: string) => {
    try {
      const text = message || input;

      // create the userMessage
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: text,
      };

      const updatedMessages = [...messages, userMessage];

      setMessages(updatedMessages);

      setInput("");

      setIsLoading(true);

      // call the Gemini API.
      const groqResponse: string = await getChatResponse(updatedMessages, model);

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: groqResponse,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      speak(groqResponse);

    } catch (error) {
      console.error("Error sending message:", error);
      setError(`Failed to send message to groq.`);

    } finally {
      setIsLoading(false);
    }
  };

  const retry = async () => {
    try {
      setIsLoading(true);

      // call the chat API with the latest messages
      const groqResponse: string = await getChatResponse(messages, model);

      // Create the assistant message and append it
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: groqResponse,
      };

      setMessages((messages) => [...messages, assistantMessage]);

      // speak the assistant response
      speak(groqResponse);

    } catch (error) {
      console.error("Error retrying message:", error);
      setError(`Failed to retry message to groq: ${String(error)}`);

    } finally {
      setIsLoading(false);
    }
     
  }

  return {
    messages,
    input,
    setInput,
    sendMessage,
    isLoading,
    error,
    retry,
    model,
    setModel,
  };
}