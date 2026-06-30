import type { ChatMessage } from "../types";

const MODEL = "gemini-3.1-flash-lite";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export class GeminiError extends Error {}

interface GenerateContentResponse {
  candidates?: {
    content?: {
      parts?: { text?: string }[];
    };
  }[];
  promptFeedback?: {
    blockReason?: string;
  };
}

async function callGemini(
  apiKey: string,
  systemInstruction: string,
  messages: ChatMessage[],
): Promise<string> {
  const url = `${API_BASE}/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const body = {
    systemInstruction: {
      parts: [{ text: systemInstruction }],
    },
    contents: messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
    generationConfig: {
      temperature: 0.8,
    },
  };

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new GeminiError(
      "Gemini API에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.",
    );
  }

  if (!res.ok) {
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      throw new GeminiError(
        "API 키가 올바르지 않거나 권한이 없습니다. 키를 다시 확인해 주세요.",
      );
    }
    if (res.status === 429) {
      throw new GeminiError(
        "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
      );
    }
    throw new GeminiError(`Gemini API 오류가 발생했습니다. (코드: ${res.status})`);
  }

  const data = (await res.json()) as GenerateContentResponse;

  if (data.promptFeedback?.blockReason) {
    throw new GeminiError("응답이 안전 정책에 의해 차단되었습니다.");
  }

  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("");
  if (!text) {
    throw new GeminiError("Gemini로부터 올바른 응답을 받지 못했습니다.");
  }
  return text;
}

export async function sendDebateMessage(
  apiKey: string,
  systemInstruction: string,
  messages: ChatMessage[],
): Promise<string> {
  return callGemini(apiKey, systemInstruction, messages);
}

export async function verifyApiKey(apiKey: string): Promise<boolean> {
  try {
    await callGemini(apiKey, "You are a test.", [
      { role: "user", text: "안녕" },
    ]);
    return true;
  } catch {
    return false;
  }
}
