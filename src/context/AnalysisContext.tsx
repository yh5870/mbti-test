"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// ─── 타입 정의 ─────────────────────────────────────────────────
export type Grade = "S+" | "S" | "A" | "B" | "C" | "D" | "F";

export interface AnalysisResult {
    grade: Grade;
    alias: string;
    score: number;
    keywords: string[];
    summary: string;
    chemistry: string;
    tip: string;
    /** AI 호출 성공 여부 — false이면 Fallback 데이터 */
    isAI: boolean;
}

interface AnalysisContextType {
    result: AnalysisResult | null;
    setResult: (r: AnalysisResult | null) => void;
    isLoading: boolean;
    setIsLoading: (v: boolean) => void;
    error: string | null;
    setError: (e: string | null) => void;
}

// ─── Context 생성 ──────────────────────────────────────────────
const AnalysisContext = createContext<AnalysisContextType | null>(null);

export function AnalysisProvider({ children }: { children: ReactNode }) {
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    return (
        <AnalysisContext.Provider
            value={{ result, setResult, isLoading, setIsLoading, error, setError }}
        >
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const ctx = useContext(AnalysisContext);
    if (!ctx) throw new Error("useAnalysis must be used within AnalysisProvider");
    return ctx;
}
