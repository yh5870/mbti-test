"use client";

import { useRouter } from "next/navigation";
import TopBar from "@/components/TopBar";
import chartData from "@/data/routes/chart.json";

const { view } = chartData;

type Grade = "S+" | "S" | "A" | "B" | "C" | "D" | "F";

const GRADE_STYLE: Record<Grade, { bg: string; color: string; glow: string }> = {
    "S+": { bg: "rgba(255,215,0,0.15)", color: "#FFD700", glow: "0 0 8px rgba(255,215,0,0.5)" },
    S: { bg: "rgba(251,191,36,0.15)", color: "#FBBF24", glow: "0 0 8px rgba(251,191,36,0.4)" },
    A: { bg: "rgba(199,125,255,0.12)", color: "#C77DFF", glow: "0 0 8px rgba(199,125,255,0.3)" },
    B: { bg: "rgba(86,207,225,0.10)", color: "#56CFE1", glow: "0 0 8px rgba(86,207,225,0.3)" },
    C: { bg: "rgba(128,185,24,0.10)", color: "#80B918", glow: "none" },
    D: { bg: "rgba(156,163,175,0.08)", color: "#6B7280", glow: "none" },
    F: { bg: "rgba(239,68,68,0.08)", color: "#EF4444", glow: "none" },
};

const LEGEND: Array<{ grade: Grade; label: string }> = [
    { grade: "S+", label: "환상" },
    { grade: "S", label: "최고" },
    { grade: "A", label: "찰떡" },
    { grade: "B", label: "양호" },
    { grade: "C", label: "배려" },
    { grade: "D", label: "주의" },
    { grade: "F", label: "상극" },
];

export default function ChartPage() {
    const router = useRouter();

    const handleCellClick = (row: string, col: string) => {
        router.push(`/result/${row}/${col}`);
    };

    return (
        <div className="min-h-dvh bg-[#0A0A0F] flex flex-col">
            <TopBar title="전체 궁합표" showChart={false} />

            {/* Description */}
            <div className="px-5 pb-2">
                <p className="text-xs text-gray-500 text-center">
                    {view.description} · 셀을 터치하면 결과를 볼 수 있어요
                </p>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-2 px-5 mb-3 flex-wrap">
                {LEGEND.map(({ grade, label }) => {
                    const s = GRADE_STYLE[grade];
                    return (
                        <div
                            key={grade}
                            className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded"
                            style={{ background: s.bg, color: s.color }}
                        >
                            <span>{grade}</span>
                            <span className="opacity-70 font-normal">{label}</span>
                        </div>
                    );
                })}
            </div>

            {/* Chart — horizontal scroll */}
            <div className="flex-1 overflow-auto px-2 pb-8">
                <div style={{ minWidth: "max-content" }}>
                    {/* Header row */}
                    <div className="flex">
                        <div className="w-10 h-8 shrink-0" />
                        {view.types.map((col) => (
                            <div
                                key={col}
                                className="w-10 h-8 shrink-0 flex items-center justify-center sticky top-0"
                                style={{ background: "#0A0A0F" }}
                            >
                                <span className="text-[8px] font-bold text-gray-500 leading-tight text-center">
                                    {col.substring(0, 2)}
                                    <br />
                                    {col.substring(2)}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Data rows */}
                    {view.types.map((row) => (
                        <div key={row} className="flex">
                            {/* Row header */}
                            <div
                                className="w-10 shrink-0 flex items-center justify-center sticky left-0"
                                style={{ background: "#0A0A0F", zIndex: 10 }}
                            >
                                <span className="text-[8px] font-bold text-gray-500 leading-tight text-center">
                                    {row.substring(0, 2)}
                                    <br />
                                    {row.substring(2)}
                                </span>
                            </div>

                            {/* Grade cells */}
                            {view.types.map((col) => {
                                const grade = (
                                    (view.gradeMatrix as Record<string, Record<string, string>>)[row]?.[col] ?? "B"
                                ) as Grade;
                                const style = GRADE_STYLE[grade];
                                const isSelf = row === col;

                                return (
                                    <button
                                        key={col}
                                        onClick={() => handleCellClick(row, col)}
                                        className="w-10 h-10 shrink-0 flex items-center justify-center text-xs font-black transition-all active:scale-90 rounded-sm m-px"
                                        style={{
                                            background: isSelf ? "rgba(255,255,255,0.03)" : style.bg,
                                            color: isSelf ? "#374151" : style.color,
                                            boxShadow:
                                                !isSelf && (grade === "S" || grade === "A") ? style.glow : "none",
                                        }}
                                        title={`${row} × ${col}`}
                                    >
                                        {isSelf ? "—" : grade}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
