"use client";

import { use, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TopBar from "@/components/TopBar";
import { usePayment } from "@/context/PaymentContext";
import reportData from "@/data/routes/report.json";

interface ReportPageProps {
    params: Promise<{ id: string }>;
}

function ReportContent({ id }: { id: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { isUnlocked } = usePayment();

    const my = searchParams.get("my") ?? "";
    const your = searchParams.get("your") ?? "";

    useEffect(() => {
        if (!isUnlocked(id)) {
            router.replace(`/checkout?my=${my}&your=${your}`);
        }
    }, [id, isUnlocked, my, your, router]);

    if (!isUnlocked(id)) {
        return (
            <div className="min-h-dvh bg-[#0A0A0F] flex items-center justify-center">
                <p className="text-gray-400 text-sm">리디렉션 중...</p>
            </div>
        );
    }

    const { view } = reportData;

    return (
        <div className="min-h-dvh bg-[#0A0A0F] flex flex-col">
            <TopBar title="프리미엄 공략집" />

            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-10">
                {/* Header badge */}
                <div className="flex items-center gap-2 mb-5">
                    <span className="text-xl">✨</span>
                    <div>
                        <h1 className="text-base font-black gradient-text">{view.title}</h1>
                        {my && your && (
                            <p className="text-xs text-gray-500">
                                {my} × {your} 맞춤 분석
                            </p>
                        )}
                    </div>
                    <span
                        className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{
                            background: "rgba(255,215,0,0.1)",
                            color: "#FFD700",
                            border: "1px solid rgba(255,215,0,0.2)",
                        }}
                    >
                        PREMIUM
                    </span>
                </div>

                {/* Sections */}
                <div className="flex flex-col gap-4">
                    {view.sections.map((section) => (
                        <div key={section.id} className="glass-card p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-xl">{section.emoji}</span>
                                <h3 className="text-sm font-black text-white">{section.title}</h3>
                            </div>
                            <div className="flex flex-col gap-2">
                                {section.items.map((item, i) => (
                                    <div key={i} className="flex gap-3">
                                        <span className="text-xs text-purple-400 font-bold mt-0.5 shrink-0">
                                            {i + 1}.
                                        </span>
                                        <p className="text-sm text-gray-300 leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer note */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-600">
                        ✨ 이 공략집은 MBTI 유형 특성을 기반으로 한 재미 목적의 콘텐츠예요
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function ReportPage({ params }: ReportPageProps) {
    const { id } = use(params);
    return (
        <Suspense
            fallback={
                <div className="min-h-dvh bg-[#0A0A0F] flex items-center justify-center text-gray-400">
                    로딩 중...
                </div>
            }
        >
            <ReportContent id={id} />
        </Suspense>
    );
}
