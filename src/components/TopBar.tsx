"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

interface TopBarProps {
    title?: string;
    showBack?: boolean;
    showChart?: boolean;
    onBack?: () => void;
}

export default function TopBar({ title, showBack = true, showChart = true, onBack }: TopBarProps) {
    const router = useRouter();

    const handleBack = () => {
        if (onBack) { onBack(); return; }
        router.back();
    };

    return (
        <header
            className="flex items-center justify-between px-5 h-14"
            style={{ paddingTop: "var(--safe-top)" }}
        >
            {/* Left */}
            <div className="w-10 flex items-center">
                {showBack && (
                    <button
                        onClick={handleBack}
                        className="w-10 h-10 flex items-center justify-center rounded-full active:bg-white/10 transition-colors"
                        aria-label="뒤로가기"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 5l-7 7 7 7" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Center */}
            <div className="flex-1 text-center">
                {title ? (
                    <span className="text-base font-bold tracking-tight">{title}</span>
                ) : (
                    <Link href="/" className="inline-block">
                        <span className="text-lg font-black gradient-text tracking-tight">MBTI 케미 마스터</span>
                    </Link>
                )}
            </div>

            {/* Right */}
            <div className="w-10 flex items-center justify-end">
                {showChart && (
                    <Link
                        href="/chart"
                        className="w-10 h-10 flex items-center justify-center rounded-full active:bg-white/10 transition-colors"
                        aria-label="전체 궁합표"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="3" width="7" height="7" rx="1" />
                            <rect x="3" y="14" width="7" height="7" rx="1" />
                            <rect x="14" y="14" width="7" height="7" rx="1" />
                        </svg>
                    </Link>
                )}
            </div>
        </header>
    );
}
