"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelection } from "@/context/SelectionContext";
import { useAnalysis, type AnalysisResult, type Grade } from "@/context/AnalysisContext";
import loadingData from "@/data/routes/loading.json";
import resultFallbackData from "@/data/routes/result.json";

const { view } = loadingData;

// ─── 정적 Fallback 데이터 변환 ───────────────────────────────────
function getFallbackResult(myMbti: string, yourMbti: string): AnalysisResult {
    const pairKey = `${myMbti}_${yourMbti}`;
    const compat =
        (resultFallbackData.compatibility as Record<string, typeof resultFallbackData.compatibility.DEFAULT>)[pairKey]
        ?? resultFallbackData.compatibility.DEFAULT;

    return {
        grade: compat.grade as Grade,
        alias: compat.alias,
        score: compat.score,
        keywords: compat.keywords,
        summary: compat.summary,
        chemistry: compat.chemistry,
        tip: compat.tip,
        isAI: false,
    };
}

export default function LoadingPage() {
    const router = useRouter();
    const { myMbti, yourMbti } = useSelection();
    const { setResult } = useAnalysis();
    const [progress, setProgress] = useState(0);
    const [msgIndex, setMsgIndex] = useState(0);
    const [statusMsg, setStatusMsg] = useState(""); // AI 상태 표시용
    const hasFetched = useRef(false);

    useEffect(() => {
        if (!myMbti || !yourMbti) {
            router.replace("/select");
            return;
        }
        if (hasFetched.current) return;
        hasFetched.current = true;

        const duration = view.durationMs; // 2500ms
        const start = Date.now();

        // ── 진행 바 인터벌 ──────────────────────────────────────
        const progressInterval = setInterval(() => {
            const elapsed = Date.now() - start;
            // AI 응답 전까지는 최대 95%에서 멈춤
            const pct = Math.min(Math.floor((elapsed / duration) * 95), 95);
            setProgress(pct);
        }, 30);

        // ── 메시지 인터벌 ────────────────────────────────────────
        const msgInterval = setInterval(() => {
            setMsgIndex((i) => (i + 1) % view.messages.length);
        }, Math.floor(duration / view.messages.length));

        // ── AI API 호출 ──────────────────────────────────────────
        const navigate = (result: AnalysisResult) => {
            clearInterval(progressInterval);
            clearInterval(msgInterval);
            setResult(result);
            setProgress(100);

            setTimeout(() => {
                router.push(`/result/${myMbti}/${yourMbti}`);
            }, 350);
        };

        const runAnalysis = async () => {
            // 최소 표시 시간 보장 (UX)
            const minDisplayMs = 2000;
            const fetchTimeoutMs = 18000; // 18초 내 응답 없으면 fallback
            const fetchStart = Date.now();

            try {
                setStatusMsg("AI 분석 중...");

                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), fetchTimeoutMs);

                const res = await fetch("/api/analyze", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ myMbti, yourMbti }),
                    cache: "no-store",
                    signal: controller.signal,
                });

                clearTimeout(timeoutId);

                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const json = await res.json();
                if (!json.ok || !json.data) throw new Error("Invalid response");

                const aiResult: AnalysisResult = { ...json.data, isAI: true };

                // 최소 표시 시간 남은 시간만큼 대기
                const elapsed = Date.now() - fetchStart;
                const remaining = Math.max(0, minDisplayMs - elapsed);
                await new Promise((r) => setTimeout(r, remaining));

                setStatusMsg("분석 완료! ✨");
                navigate(aiResult);
            } catch (err) {
                const isTimeout = err instanceof Error && err.name === "AbortError";
                console.warn("[LoadingPage] AI failed, using fallback:", err);
                setStatusMsg(isTimeout ? "시간 초과, 기본 분석으로 표시" : "AI 분석 완료");

                const elapsed = Date.now() - fetchStart;
                const remaining = Math.max(0, minDisplayMs - elapsed);
                await new Promise((r) => setTimeout(r, remaining));

                navigate(getFallbackResult(myMbti, yourMbti));
            }
        };

        runAnalysis();

        return () => {
            clearInterval(progressInterval);
            clearInterval(msgInterval);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [myMbti, yourMbti]);

    return (
        <div
            className="min-h-dvh flex flex-col items-center justify-center relative overflow-hidden"
            style={{
                background:
                    "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(157,78,221,0.3) 0%, transparent 70%), #0A0A0F",
            }}
        >
            {/* MBTI pair */}
            <div className="text-center mb-10">
                <p className="text-xs text-gray-500 tracking-[0.2em] uppercase mb-2">
                    케미 분석 중
                </p>
                <p className="text-2xl font-black">
                    <span style={{ color: "#C77DFF" }}>{myMbti}</span>
                    <span className="text-gray-500 mx-3">×</span>
                    <span style={{ color: "#56CFE1" }}>{yourMbti}</span>
                </p>
            </div>

            {/* Pulse rings */}
            <div
                className="relative flex items-center justify-center mb-10"
                style={{ width: 200, height: 200 }}
            >
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: "100%",
                            height: "100%",
                            border: "1px solid rgba(157,78,221,0.4)",
                            animation: `pulse-ring 1.8s ease-out ${i * 0.6}s infinite`,
                        }}
                    />
                ))}

                {/* Center orb */}
                <div
                    className="relative rounded-full flex items-center justify-center"
                    style={{
                        width: 80,
                        height: 80,
                        background:
                            "radial-gradient(circle, rgba(157,78,221,0.8) 0%, rgba(224,64,251,0.4) 60%, transparent 100%)",
                        boxShadow:
                            "0 0 40px rgba(157,78,221,0.6), 0 0 80px rgba(157,78,221,0.3)",
                    }}
                >
                    <span className="text-3xl">🔮</span>
                </div>

                {/* Scan line */}
                <div
                    className="absolute left-0 right-0 h-0.5"
                    style={{
                        background:
                            "linear-gradient(90deg, transparent, #9D4EDD, #E040FB, #9D4EDD, transparent)",
                        filter: "blur(1px)",
                        animation: "scan 1.4s linear infinite",
                    }}
                />
            </div>

            {/* Rotating message */}
            <div className="h-7 mb-2 text-center">
                <p
                    key={msgIndex}
                    className="text-sm text-gray-300 font-medium"
                    style={{ animation: "fadeIn 300ms ease" }}
                >
                    {view.messages[msgIndex]}
                </p>
            </div>

            {/* AI 상태 메시지 */}
            {statusMsg && (
                <p className="text-xs text-purple-400 mb-4 h-4" style={{ animation: "fadeIn 400ms ease" }}>
                    {statusMsg}
                </p>
            )}
            {!statusMsg && <div className="mb-4 h-4" />}

            {/* Progress bar */}
            <div className="w-56">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>분석 중...</span>
                    <span className="font-bold text-purple-400">{progress}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full rounded-full transition-all duration-75"
                        style={{
                            width: `${progress}%`,
                            background: "linear-gradient(90deg, #9D4EDD, #E040FB)",
                            boxShadow: "0 0 8px rgba(224,64,251,0.5)",
                        }}
                    />
                </div>
            </div>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}
