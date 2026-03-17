"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TopBar from "@/components/TopBar";
import { usePayment } from "@/context/PaymentContext";
import checkoutData from "@/data/routes/checkout.json";

const { view } = checkoutData;

function CheckoutContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { unlock } = usePayment();

    const my = searchParams.get("my") ?? "ENFP";
    const your = searchParams.get("your") ?? "INTJ";
    const pairId = `${my}_${your}`;

    const [loading, setLoading] = useState(false);
    const [method, setMethod] = useState("card");

    const handleSuccess = () => {
        setLoading(true);
        setTimeout(() => {
            unlock(pairId);
            router.push(`/report/${pairId}?my=${my}&your=${your}`);
        }, 1500);
    };

    const handleFail = () => {
        alert("결제에 실패했어요.\n다시 시도해주세요.");
    };

    const methods = [
        { id: "card", label: "💳 신용카드" },
        { id: "kakao", label: "🟡 카카오페이" },
        { id: "naver", label: "🟢 네이버페이" },
        { id: "phone", label: "📱 휴대폰 결제" },
    ];

    return (
        <div className="min-h-dvh bg-[#0A0A0F] flex flex-col">
            <TopBar title="결제" />

            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-36">
                {/* Product info */}
                <div className="glass-card neon-border p-5 mb-5">
                    <p className="section-label mb-1">구매 상품</p>
                    <h2 className="text-xl font-black text-white mb-1">{view.product}</h2>
                    <p className="text-xs text-gray-400 mb-3">
                        {my} × {your} 전용
                    </p>
                    <p className="text-xs text-gray-400 mb-4">{view.description}</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black" style={{ color: "#C77DFF" }}>
                            ₩{Number(view.price).toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-500">원</span>
                    </div>
                </div>

                {/* Benefits */}
                <div className="glass-card p-4 mb-5">
                    <p className="section-label mb-3">포함 내용 🎁</p>
                    <div className="flex flex-col gap-2">
                        {view.benefits.map((b, i) => (
                            <p key={i} className="text-sm text-gray-300">
                                {b}
                            </p>
                        ))}
                    </div>
                </div>

                {/* Payment methods */}
                <div className="mb-5">
                    <p className="section-label mb-3">결제 수단</p>
                    <div className="grid grid-cols-2 gap-2">
                        {methods.map((m) => (
                            <button
                                key={m.id}
                                onClick={() => setMethod(m.id)}
                                className="glass-card p-3 text-sm font-semibold text-left transition-all active:scale-95"
                                style={{
                                    border: `1.5px solid ${method === m.id ? "#9D4EDD" : "#2D2D4E"}`,
                                    color: method === m.id ? "#C77DFF" : "#9CA3AF",
                                }}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Security badge */}
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    <span>🔒 SSL 보안 결제</span>
                    <span>·</span>
                    <span className="font-bold text-blue-400">Toss Payments (시뮬레이션)</span>
                </div>
            </div>

            {/* Sticky bottom */}
            <div className="sticky-bar flex flex-col gap-2">
                <button className="btn-primary" onClick={handleSuccess} disabled={loading}>
                    {loading ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                                <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            결제 처리 중...
                        </span>
                    ) : (
                        `✓ ₩${Number(view.price).toLocaleString()} 테스트 결제하기`
                    )}
                </button>
                <button className="btn-secondary" onClick={handleFail}>
                    ✗ 결제 실패 시뮬레이션
                </button>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-dvh bg-[#0A0A0F] flex items-center justify-center text-gray-400">
                    로딩 중...
                </div>
            }
        >
            <CheckoutContent />
        </Suspense>
    );
}
