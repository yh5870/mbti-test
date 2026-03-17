"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelection } from "@/context/SelectionContext";
import TopBar from "@/components/TopBar";
import GradeEmblem from "@/components/GradeEmblem";
import homeData from "@/data/routes/home.json";

type Grade = "S+" | "S" | "A" | "B" | "C" | "D" | "F";

export default function HomePage() {
  const router = useRouter();
  const { setNaturalInput, setMyMbti, setYourMbti } = useSelection();
  const [input, setInput] = useState("");
  const [isParsing, setIsParsing] = useState(false);

  const handleStart = async () => {
    setNaturalInput(input);
    const trimmed = input.trim();

    if (trimmed.length > 0) {
      setIsParsing(true);
      try {
        const res = await fetch("/api/parse-mbti", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: trimmed }),
        });
        const json = await res.json();
        if (json.myMbti) setMyMbti(json.myMbti);
        if (json.yourMbti) setYourMbti(json.yourMbti);
        await new Promise((r) => setTimeout(r, 50));
      } catch {
        // 파싱 실패 시 select로 이동 (빈 상태)
      } finally {
        setIsParsing(false);
      }
    }

    router.push("/select");
  };

  const handleRankingTap = (my: string, your: string) => {
    setMyMbti(my);
    setYourMbti(your);
    router.push(`/result/${my}/${your}`);
  };

  const { view } = homeData;

  return (
    <div className="min-h-dvh mesh-bg flex flex-col">
      <TopBar showBack={false} />

      {/* Hero */}
      <div className="flex-1 flex flex-col px-5 pt-6 pb-32">
        {/* Title */}
        <div className="mb-8 text-center animate-float">
          <div className="text-5xl mb-3">🔮</div>
          <h1 className="text-3xl font-black leading-tight mb-2">
            <span className="gradient-text">{view.headline}</span>
          </h1>
          <p className="text-sm text-gray-400">{view.subheadline}</p>
        </div>

        {/* Natural Language Input */}
        <div className="mb-6 neon-border">
          <div className="glass-card p-4">
            <p className="section-label mb-2">💬 고민을 자유롭게 입력하세요</p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={view.placeholder}
              rows={3}
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 resize-none outline-none leading-relaxed"
            />
          </div>
        </div>

        {/* Popular Rankings */}
        <div>
          <p className="section-label mb-3">🔥 {view.rankingTitle}</p>
          <div className="flex flex-col gap-3">
            {view.ranking.map((item, i) => (
              <button
                key={`${item.my}_${item.your}`}
                onClick={() => handleRankingTap(item.my, item.your)}
                className="glass-card neon-border p-4 flex items-center gap-4 text-left w-full active:scale-[0.98] transition-transform"
              >
                <span className="text-xl font-black text-gray-500">#{i + 1}</span>
                <GradeEmblem grade={item.grade as Grade} size="sm" />
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-0.5">{item.my} × {item.your}</p>
                  <p className="text-sm font-bold text-white">{item.alias}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="sticky-bar">
        <button
          className="btn-primary"
          onClick={handleStart}
          disabled={isParsing}
        >
          {isParsing ? "분석 중..." : "✨ 궁합 확인하기"}
        </button>
      </div>
    </div>
  );
}
