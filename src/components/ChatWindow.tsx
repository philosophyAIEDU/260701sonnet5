import { useEffect, useRef, useState } from "react";
import { sendDebateMessage, GeminiError } from "../lib/gemini";
import {
  buildDebateSystemPrompt,
  buildOpeningMessage,
} from "../lib/prompts";
import type { ChatMessage, Stance, Topic } from "../types";

interface Props {
  apiKey: string;
  topic: Topic;
  stance: Stance;
  onEnd: (messages: ChatMessage[]) => void;
  onBack: () => void;
}

export default function ChatWindow({ apiKey, topic, stance, onEnd, onBack }: Props) {
  const systemInstruction = buildDebateSystemPrompt(topic, stance);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "model", text: buildOpeningMessage(stance) },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const reply = await sendDebateMessage(apiKey, systemInstruction, nextMessages);
      setMessages([...nextMessages, { role: "model", text: reply }]);
    } catch (e) {
      setError(e instanceof GeminiError ? e.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const userTurns = messages.filter((m) => m.role === "user").length;

  return (
    <div className="mx-auto flex h-screen max-w-2xl flex-col px-4 py-4">
      <header className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <button
            onClick={onBack}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            ← 주제 다시 선택
          </button>
          <h1 className="mt-1 text-sm font-semibold text-slate-900">
            {topic.title}
          </h1>
          <p className="text-xs text-slate-500">
            나: {stance} · 토론 메이트: {stance === "찬성" ? "반대" : "찬성"}
          </p>
        </div>
        <button
          onClick={() => onEnd(messages)}
          disabled={userTurns === 0}
          className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-40"
        >
          토론 마치고 평가받기
        </button>
      </header>

      <div className="flex-1 overflow-y-auto py-4">
        <div className="space-y-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-slate-100 px-4 py-2.5 text-sm text-slate-400">
                입력 중...
              </div>
            </div>
          )}
        </div>
        <div ref={bottomRef} />
      </div>

      {error && (
        <p className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="flex items-end gap-2 border-t border-slate-200 pt-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="당신의 주장을 입력하세요... (Shift+Enter로 줄바꿈)"
          rows={2}
          className="flex-1 resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-40"
        >
          전송
        </button>
      </div>
    </div>
  );
}
