import { useState } from "react";
import { verifyApiKey } from "../lib/gemini";

interface Props {
  onSaved: (apiKey: string) => void;
}

export default function ApiKeyGate({ onSaved }: Props) {
  const [apiKey, setApiKey] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = apiKey.trim();
    if (!trimmed) {
      setError("API 키를 입력해 주세요.");
      return;
    }
    setVerifying(true);
    setError(null);
    const ok = await verifyApiKey(trimmed);
    setVerifying(false);
    if (!ok) {
      setError("API 키를 확인할 수 없습니다. 키가 올바른지 확인해 주세요.");
      return;
    }
    localStorage.setItem("gemini_api_key", trimmed);
    onSaved(trimmed);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900">토론 메이트</h1>
        <p className="mt-2 text-sm text-slate-600">
          시작하려면 Gemini API 키를 입력해 주세요. 키는 이 브라우저에만
          저장되며 외부 서버로 전송되지 않습니다.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Gemini API 키 입력"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={verifying}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {verifying ? "확인 중..." : "시작하기"}
          </button>
        </form>
        <p className="mt-4 text-xs text-slate-400">
          API 키는{" "}
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-slate-600"
          >
            Google AI Studio
          </a>
          에서 무료로 발급받을 수 있습니다.
        </p>
      </div>
    </div>
  );
}
