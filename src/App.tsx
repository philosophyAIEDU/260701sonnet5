import { useState } from "react";
import ApiKeyGate from "./components/ApiKeyGate";
import TopicSelector from "./components/TopicSelector";
import ChatWindow from "./components/ChatWindow";
import FeedbackView from "./components/FeedbackView";
import type { ChatMessage, Stance, Topic } from "./types";

type Screen =
  | { name: "topic" }
  | { name: "chat"; topic: Topic; stance: Stance }
  | { name: "feedback"; topic: Topic; stance: Stance; messages: ChatMessage[] };

export default function App() {
  const [apiKey, setApiKey] = useState<string | null>(() =>
    localStorage.getItem("gemini_api_key"),
  );
  const [screen, setScreen] = useState<Screen>({ name: "topic" });

  if (!apiKey) {
    return <ApiKeyGate onSaved={setApiKey} />;
  }

  if (screen.name === "topic") {
    return (
      <TopicSelector
        onStart={(topic, stance) => setScreen({ name: "chat", topic, stance })}
        onChangeApiKey={() => {
          localStorage.removeItem("gemini_api_key");
          setApiKey(null);
        }}
      />
    );
  }

  if (screen.name === "chat") {
    return (
      <ChatWindow
        apiKey={apiKey}
        topic={screen.topic}
        stance={screen.stance}
        onBack={() => setScreen({ name: "topic" })}
        onEnd={(messages) =>
          setScreen({
            name: "feedback",
            topic: screen.topic,
            stance: screen.stance,
            messages,
          })
        }
      />
    );
  }

  return (
    <FeedbackView
      apiKey={apiKey}
      topic={screen.topic}
      stance={screen.stance}
      messages={screen.messages}
      onRestart={() => setScreen({ name: "topic" })}
    />
  );
}
