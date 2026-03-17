"use client";

type Grade = "S+" | "S" | "A" | "B" | "C" | "D" | "F";

interface GradeEmblemProps {
    grade: Grade;
    label?: string;
    size?: "sm" | "md" | "lg";
}

const GRADE_CONFIG: Record<Grade, { color: string; glow: string; bg: string }> = {
    "S+": { color: "#FFD700", glow: "rgba(255,215,0,0.5)", bg: "rgba(255,215,0,0.1)" },
    S: { color: "#FBBF24", glow: "rgba(251,191,36,0.4)", bg: "rgba(251,191,36,0.08)" },
    A: { color: "#C77DFF", glow: "rgba(199,125,255,0.4)", bg: "rgba(199,125,255,0.08)" },
    B: { color: "#56CFE1", glow: "rgba(86,207,225,0.4)", bg: "rgba(86,207,225,0.08)" },
    C: { color: "#80B918", glow: "rgba(128,185,24,0.4)", bg: "rgba(128,185,24,0.08)" },
    D: { color: "#9CA3AF", glow: "rgba(156,163,175,0.3)", bg: "rgba(156,163,175,0.06)" },
    F: { color: "#EF4444", glow: "rgba(239,68,68,0.4)", bg: "rgba(239,68,68,0.08)" },
};

const SIZE_CONFIG = {
    sm: { outer: 72, inner: 60, fontSize: "1.75rem", labelSize: "0.6875rem" },
    md: { outer: 100, inner: 82, fontSize: "2.5rem", labelSize: "0.75rem" },
    lg: { outer: 128, inner: 106, fontSize: "3.25rem", labelSize: "0.875rem" },
};

export default function GradeEmblem({ grade, label, size = "lg" }: GradeEmblemProps) {
    const cfg = GRADE_CONFIG[grade];
    const sz = SIZE_CONFIG[size];

    return (
        <div className="flex flex-col items-center gap-2">
            {/* Outer ring */}
            <div
                style={{
                    width: sz.outer,
                    height: sz.outer,
                    borderRadius: "50%",
                    border: `2px solid ${cfg.color}`,
                    boxShadow: `0 0 32px ${cfg.glow}, 0 0 64px ${cfg.glow}, inset 0 0 24px ${cfg.glow}`,
                    background: cfg.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                {/* Inner circle */}
                <div
                    style={{
                        width: sz.inner,
                        height: sz.inner,
                        borderRadius: "50%",
                        border: `1px solid ${cfg.color}66`,
                        background: `radial-gradient(circle, ${cfg.glow} 0%, transparent 70%)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <span
                        style={{
                            fontSize: sz.fontSize,
                            fontWeight: 900,
                            color: cfg.color,
                            textShadow: `0 0 20px ${cfg.glow}`,
                            lineHeight: 1,
                            letterSpacing: "-0.02em",
                            fontFamily: "system-ui, sans-serif",
                        }}
                    >
                        {grade}
                    </span>
                </div>
            </div>

            {/* Label */}
            {label && (
                <span
                    style={{
                        fontSize: sz.labelSize,
                        fontWeight: 700,
                        color: cfg.color,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        opacity: 0.85,
                    }}
                >
                    {label}
                </span>
            )}
        </div>
    );
}
