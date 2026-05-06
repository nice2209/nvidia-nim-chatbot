"use client";

import { useState, useEffect, useCallback } from "react";
import { ModelSelector } from "@/components/model-selector";
import { SystemPromptPanel } from "@/components/system-prompt-panel";
import { ChatMessages, type Message } from "@/components/chat-messages";
import { ChatInput } from "@/components/chat-input";

export default function Home() {
  const [models, setModels] = useState<{ id: string; object: string }[]>([]);
  const [model, setModel] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("You are a helpful assistant.");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/models")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setModels(data);
          if (data.length > 0) setModel(data[0].id);
        } else {
          setError(data.error ?? "모델 목록 조회 실패");
        }
      })
      .catch(() => setError("API 연결 실패. NVIDIA_API_KEY를 확인하세요."));
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!model || isLoading) return;
      setError("");

      const userMessage: Message = { role: "user", content };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setIsLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: nextMessages, model, systemPrompt }),
        });

        if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

        const assistantMessage: Message = { role: "assistant", content: "" };
        setMessages((prev) => [...prev, assistantMessage]);

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = { role: "assistant", content: accumulated };
            return updated;
          });
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
        setMessages((prev) => prev.filter((_, i) => i < prev.length - 1));
      } finally {
        setIsLoading(false);
      }
    },
    [model, messages, systemPrompt, isLoading]
  );

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900">
      <header className="border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center gap-4">
        <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100 shrink-0">
          NVIDIA Chatbot
        </h1>
        <div className="flex-1">
          <ModelSelector models={models} value={model} onChange={setModel} disabled={isLoading} />
        </div>
        <button
          onClick={() => setMessages([])}
          className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 shrink-0"
        >
          대화 초기화
        </button>
      </header>

      <SystemPromptPanel value={systemPrompt} onChange={setSystemPrompt} disabled={isLoading} />

      {error && (
        <div className="mx-4 mt-3 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-3 py-2 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      <ChatMessages messages={messages} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}
