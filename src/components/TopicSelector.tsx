import { useState } from "react";
import { CATEGORIES, TOPICS } from "../data/topics";
import type { Stance, Topic } from "../types";

interface Props {
  onStart: (topic: Topic, stance: Stance) => void;
  onChangeApiKey: () => void;
}

export default function TopicSelector({ onStart, onChangeApiKey }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [customTopic, setCustomTopic] = useState("");
  const [stance, setStance] = useState<Stance>("찬성");

  const filteredTopics = TOPICS.filter((t) => t.category === activeCategory);

  function handleStart() {
    if (selectedTopic) {
      onStart(selectedTopic, stance);
      return;
    }
    if (customTopic.trim()) {
      onStart(
        {
          id: "custom",
          category: "직접 입력",
          title: customTopic.trim(),
          description: "사용자가 직접 입력한 주제입니다.",
        },
        stance,
      );
    }
  }

  const canStart = Boolean(selectedTopic || customTopic.trim());

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-10">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">토론 메이트</h1>
          <p className="mt-1 text-sm text-slate-600">
            토론할 주제와 입장을 선택하고, AI 토론 상대와 논쟁해 보세요.
          </p>
        </div>
        <button
          onClick={onChangeApiKey}
          className="text-xs text-slate-400 underline hover:text-slate-600"
        >
          API 키 변경
        </button>
      </div>

      <section className="mt-8">
        <h2 className="text-sm font-semibold text-slate-700">주제 선택</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedTopic(null);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                setSelectedTopic(topic);
                setCustomTopic("");
              }}
              className={`rounded-xl border p-4 text-left transition ${
                selectedTopic?.id === topic.id
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-slate-200 bg-white hover:border-indigo-300"
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">
                {topic.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">{topic.description}</p>
            </button>
          ))}
        </div>

        <div className="mt-4">
          <label className="text-xs font-medium text-slate-500">
            또는 직접 주제 입력하기
          </label>
          <input
            value={customTopic}
            onChange={(e) => {
              setCustomTopic(e.target.value);
              setSelectedTopic(null);
            }}
            placeholder="예: 단원고 수학여행은 의무화되어야 하는가?"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold text-slate-700">입장 선택</h2>
        <div className="mt-3 flex gap-3">
          {(["찬성", "반대"] as Stance[]).map((s) => (
            <button
              key={s}
              onClick={() => setStance(s)}
              className={`flex-1 rounded-xl border py-3 text-sm font-semibold transition ${
                stance === s
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
              }`}
            >
              나는 "{s}" 입장이에요
            </button>
          ))}
        </div>
      </section>

      <button
        onClick={handleStart}
        disabled={!canStart}
        className="mt-8 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        토론 시작하기
      </button>
    </div>
  );
}
