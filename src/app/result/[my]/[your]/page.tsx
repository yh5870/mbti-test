"use client";

import { use, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import TopBar from "@/components/TopBar";
import GradeEmblem from "@/components/GradeEmblem";
import Toast, { useToast } from "@/components/Toast";
import { useAnalysis, type Grade } from "@/context/AnalysisContext";
import { useSelection } from "@/context/SelectionContext";
import resultFallbackData from "@/data/routes/result.json";

interface ResultPageProps {
    params: Promise<{ my: string; your: string }>;
}

// gradeConfig는 result.json에서 그대로 가져옴
type GradeConfig = typeof resultFallbackData.gradeConfig;

export default function ResultPage({ params }: ResultPageProps) {
    const { my, your } = use(params);
    const router = useRouter();
    const { toast, showToast } = useToast();
    const { result: aiResult } = useAnalysis();
    const { setMyMbti, setYourMbti } = useSelection();
    const captureRef = useRef<HTMLDivElement>(null);
    const [isSaving, setIsSaving] = useState(false);

    // ─── 데이터 소스 결정: AI 결과 > 정적 Fallback ──────────────────
    let compat: {
        grade: Grade;
        alias: string;
        score: number;
        keywords: string[];
        summary: string;
        chemistry: string;
        tip: string;
        isAI?: boolean;
    };

    if (aiResult) {
        // AI 응답 사용
        compat = aiResult;
    } else {
        // 직접 URL 접근 등 Context 없을 때 Fallback
        const pairKey = `${my}_${your}`;
        const staticCompat =
            (resultFallbackData.compatibility as Record<string, typeof resultFallbackData.compatibility.DEFAULT>)[pairKey]
            ?? resultFallbackData.compatibility.DEFAULT;

        compat = { ...staticCompat, grade: staticCompat.grade as Grade, isAI: false };
    }

    const gradeCfg = resultFallbackData.gradeConfig[compat.grade as keyof GradeConfig];

    const handleSaveImage = async () => {
        if (!captureRef.current || isSaving) return;
        setIsSaving(true);
        const el = captureRef.current;
        try {
            el.classList.add("capture-mode");
            await new Promise((r) => setTimeout(r, 50));

            const { toPng, toJpeg } = await import("html-to-image");
            const pixelRatio = typeof window !== "undefined" && window.innerWidth < 768 ? 1.25 : 1.5;
            const opts = { backgroundColor: "#0A0A0F", pixelRatio, cacheBust: true };

            let dataUrl: string;
            let fileName: string;
            try {
                dataUrl = await toPng(captureRef.current, opts);
                fileName = `MBTI궁합_${my}_${your}.png`;
            } catch (pngErr) {
                dataUrl = await toJpeg(captureRef.current, { ...opts, quality: 0.95 });
                fileName = `MBTI궁합_${my}_${your}.jpg`;
            }

            if (typeof navigator !== "undefined" && navigator.share) {
                const res = await fetch(dataUrl);
                const blob = await res.blob();
                const type = fileName.endsWith(".jpg") ? "image/jpeg" : "image/png";
                const file = new File([blob], fileName, { type });
                if (navigator.canShare?.({ files: [file] })) {
                    await navigator.share({
                        files: [file],
                        title: "MBTI 궁합 결과",
                    });
                    showToast("공유 완료! 갤러리에 저장했어요 📷");
                    return;
                }
            }

            const link = document.createElement("a");
            link.download = fileName;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast("이미지가 저장되었어요 📷");
        } catch (err) {
            console.error("[saveImage]", err);
            showToast("저장에 실패했어요. 다시 시도해주세요.");
        } finally {
            el?.classList.remove("capture-mode");
            setIsSaving(false);
        }
    };

    const handleAiReanalyze = () => {
        setMyMbti(my);
        setYourMbti(your);
        router.push("/loading");
    };
    const handleCopyLink = () => {
        navigator.clipboard?.writeText(window.location.href).catch(() => { });
        showToast("링크가 복사되었어요 🔗");
    };
    const handleUnlock = () => router.push(`/checkout?my=${my}&your=${your}`);

    return (
        <div
            className="min-h-dvh flex flex-col"
            style={{
                background: `radial-gradient(ellipse 70% 40% at 50% 0%, ${gradeCfg.glow} 0%, transparent 60%), #0A0A0F`,
            }}
        >
            <TopBar title="궁합 결과" />

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-36">
                {/* AI 재분석 버튼 (직접 URL 접근 시) */}
                {!aiResult && (
                    <div className="mb-4 glass-card p-4">
                        <p className="text-xs text-gray-400 mb-2">이 결과는 기본 데이터입니다.</p>
                        <button
                            onClick={handleAiReanalyze}
                            className="btn-primary w-full"
                            style={{ height: "44px", fontSize: "0.875rem" }}
                        >
                            ✨ AI로 다시 분석받기
                        </button>
                    </div>
                )}

                {/* 캡처 영역 (저장용) */}
                <div ref={captureRef} className="rounded-2xl p-4" style={{ background: "#0A0A0F" }}>
                    {/* Pair label + AI 뱃지 */}
                    <div className="text-center mb-6">
                        <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-2">
                            {my} × {your}
                        </p>
                        {compat.isAI && (
                            <span
                                className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full"
                                style={{
                                    background: "rgba(157,78,221,0.2)",
                                    border: "1px solid rgba(157,78,221,0.5)",
                                    color: "#C77DFF",
                                }}
                            >
                                ✨ AI 실시간 분석
                            </span>
                        )}
                    </div>

                    {/* Grade Emblem */}
                    <div className="flex flex-col items-center mb-6">
                        <GradeEmblem grade={compat.grade as Grade} label={gradeCfg.label} size="lg" />
                        <div className="mt-4 text-center">
                            <h2 className="text-2xl font-black text-white mb-1">{compat.alias}</h2>
                            <p className="text-sm text-gray-400">
                                {gradeCfg.emoji} {compat.summary}
                            </p>
                        </div>
                    </div>

                    {/* Score bar */}
                    <div className="glass-card p-4 mb-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-400 font-semibold">케미 지수</span>
                            <span className="text-sm font-black" style={{ color: gradeCfg.color }}>
                                {compat.score}점
                            </span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full"
                                style={{
                                    width: `${compat.score}%`,
                                    background: `linear-gradient(90deg, ${gradeCfg.color}88, ${gradeCfg.color})`,
                                    boxShadow: `0 0 8px ${gradeCfg.glow}`,
                                }}
                            />
                        </div>
                    </div>

                    {/* Keywords */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {compat.keywords.map((kw) => (
                            <span key={kw} className="keyword-badge">
                                # {kw}
                            </span>
                        ))}
                    </div>

                    {/* Chemistry description */}
                    <div className="glass-card p-4 mb-4">
                        <p className="section-label mb-2">⚡ 케미 분석</p>
                        <p className="text-sm text-gray-300 leading-relaxed">{compat.chemistry}</p>
                    </div>

                    {/* Tip */}
                    <div
                        className="rounded-2xl p-4"
                        style={{
                            background: `${gradeCfg.glow}18`,
                            border: `1px solid ${gradeCfg.color}33`,
                        }}
                    >
                        <p className="text-xs font-bold mb-1" style={{ color: gradeCfg.color }}>
                            💡 Tip
                        </p>
                        <p className="text-sm text-gray-300">{compat.tip}</p>
                    </div>
                </div>

                {/* Premium locked section */}
                <div
                    className="rounded-2xl overflow-hidden relative"
                    style={{ border: "1px solid #2D2D4E" }}
                >
                    {/* Blurred preview */}
                    <div className="p-4" style={{ filter: "blur(4px)", userSelect: "none" }}>
                        <p className="text-xs text-gray-400 mb-2">🔒 프리미엄 공략집 미리보기</p>
                        <p className="text-sm text-gray-300">• 상대방과 대화하는 법 (스크립트 포함)</p>
                        <p className="text-sm text-gray-300">• 갈등 발생 시 즉각 대처법 3가지</p>
                        <p className="text-sm text-gray-300">• 장기 관계 발전 로드맵...</p>
                    </div>
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl"
                        style={{
                            background: "rgba(10,10,15,0.85)",
                            backdropFilter: "blur(2px)",
                        }}
                    >
                        <span className="text-3xl">🔒</span>
                        <p className="text-sm font-bold text-white text-center px-4">
                            공략집을 열어서
                            <br />
                            관계를 한 단계 업그레이드하세요
                        </p>
                        <button
                            onClick={handleUnlock}
                            className="btn-primary mt-1"
                            style={{
                                width: "auto",
                                paddingLeft: "1.5rem",
                                paddingRight: "1.5rem",
                                height: "44px",
                                fontSize: "0.875rem",
                            }}
                        >
                            공략집 해금하기 →
                        </button>
                    </div>
                </div>
            </div>

            {/* Sticky share bar */}
            <div className="sticky-bar">
                <div className="flex gap-3">
                    <button
                        className="btn-secondary flex-1"
                        onClick={handleSaveImage}
                        disabled={isSaving}
                    >
                        {isSaving ? "저장 중..." : "📷 저장"}
                    </button>
                    <button className="btn-secondary flex-1" onClick={handleCopyLink}>
                        🔗 복사
                    </button>
                    <button
                        className="btn-primary"
                        style={{ flex: 1.4, width: "auto" }}
                        onClick={() => router.push("/select")}
                    >
                        다시 선택
                    </button>
                </div>
            </div>

            <Toast message={toast.message} visible={toast.visible} />
        </div>
    );
}
