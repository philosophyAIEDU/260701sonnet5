import { useEffect, useState } from "react";
import { sendDebateMessage, GeminiError } from "../lib/gemini";
import { buildFeedbackPrompt, buildFeedbackSystemPrompt } from "../lib/prompts";
import type { ChatMessage, Stance, Topic } from "../types";

interface Props {
  apiKey: string;
  topic: Topic;
  stance: Stance;
  messages: ChatMessage[];
  onRestart: () => void;
}

export default function FeedbackView({ apiKey, topic, stance, messages, onRestart }: Props) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchFeedback() {
      setLoading(true);
      setError(null);
      try {
        const systemInstruction = buildFeedbackSystemPrompt(topic, stance);
        const conversation: ChatMessage[] = [
          ...messages,
          { role: "user", text: buildFeedbackPrompt(stance) },
        ];
        const result = await sendDebateMessage(apiKey, systemInstruction, conversation);
        if (!cancelled) setFeedback(result);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof GeminiError ? e.message : "알 수 없는 오류가 발생했습니다.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchFeedback();
    return () => {
      cancelled = true;
    };
  }, [apiKey, topic, stance, messages]);

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900">토론 평가</h1>
      <p className="mt-1 text-sm text-slate-600">{topic.title}</p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        {loading && <p className="text-sm text-slate-400">평가를 작성하고 있어요...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {feedback && (
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
            {feedback}
          </div>
        )}
      </div>

      <button
        onClick={onRestart}
        className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        새 주제로 다시 토론하기
      </button>
    </div>
  );
}
