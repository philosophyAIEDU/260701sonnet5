export type Stance = "찬성" | "반대";

export interface Topic {
  id: string;
  category: string;
  title: string;
  description: string;
}

export interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export interface DebateSession {
  topic: Topic;
  stance: Stance;
  messages: ChatMessage[];
}
