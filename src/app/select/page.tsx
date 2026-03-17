"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelection } from "@/context/SelectionContext";
import TopBar from "@/components/TopBar";
import selectData from "@/data/routes/select.json";

const { view } = selectData;

export default function SelectPage() {
    const router = useRouter();
    const { myMbti, yourMbti, setMyMbti, setYourMbti } = useSelection();
    const [activeSection, setActiveSection] = useState<"my" | "your">("my");

    const handleSelect = (type: string, section: "my" | "your") => {
        if (section === "my") {
            setMyMbti(myMbti === type ? null : type);
            if (!yourMbti) setActiveSection("your");
        } else {
            setYourMbti(yourMbti === type ? null : type);
        }
    };

    const bothSelected = myMbti && yourMbti;

    const handleConfirm = () => {
        if (!bothSelected) return;
        router.push("/loading");
    };

    const getTypeColor = (type: string) =>
        (view.typeColors as Record<string, string>)[type] ?? "#9D4EDD";

    const MbtiGrid = ({ section }: { section: "my" | "your" }) => {
        const isActive = activeSection === section;
        const selected = section === "my" ? myMbti : yourMbti;

        return (
            <div>
                {/* Section header */}
                <button
                    onClick={() => setActiveSection(section)}
                    className="w-full flex items-center justify-between mb-3"
                >
                    <div className="flex items-center gap-2">
                        <span className={`section-label ${isActive ? "text-purple-400" : ""}`}>
                            {section === "my" ? "🙋 나의 MBTI는?" : "👥 상대방 MBTI는?"}
                        </span>
                        {isActive && (
                            <span className="text-[10px] font-bold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/30">
                                선택 중
                            </span>
                        )}
                    </div>
                    {selected && (
                        <span
                            className="text-xs font-black px-3 py-1 rounded-full text-white"
                            style={{ background: getTypeColor(selected) }}
                        >
                            {selected} ✓
                        </span>
                    )}
                </button>

                {/* 4x4 Grid */}
                <div className="grid grid-cols-4 gap-2">
                    {view.types.map((type) => {
                        const isSelected = section === "my" ? myMbti === type : yourMbti === type;
                        const color = getTypeColor(type);
                        return (
                            <button
                                key={type}
                                onClick={() => handleSelect(type, section)}
                                className={`mbti-btn ${isSelected ? "selected" : ""}`}
                                style={
                                    isSelected
                                        ? { background: color + "20", color: color, borderColor: color }
                                        : {}
                                }
                            >
                                {type}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-dvh bg-[#0A0A0F] flex flex-col">
            <TopBar title="MBTI 선택" />

            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-32">
                {/* My MBTI */}
                <MbtiGrid section="my" />

                {/* Divider */}
                <div className="my-5 flex items-center gap-3">
                    <div className="flex-1 h-px bg-[#2D2D4E]" />
                    <span className="text-xs text-gray-500 font-black tracking-widest">VS</span>
                    <div className="flex-1 h-px bg-[#2D2D4E]" />
                </div>

                {/* Your MBTI */}
                <MbtiGrid section="your" />

                {/* Selection summary */}
                {(myMbti || yourMbti) && (
                    <div className="mt-5 glass-card p-4 flex items-center justify-center gap-3">
                        <span
                            className="text-sm font-bold"
                            style={{ color: myMbti ? getTypeColor(myMbti) : "#4B5563" }}
                        >
                            {myMbti ?? "미선택"}
                        </span>
                        <span className="text-gray-500 text-lg font-black">×</span>
                        <span
                            className="text-sm font-bold"
                            style={{ color: yourMbti ? getTypeColor(yourMbti) : "#4B5563" }}
                        >
                            {yourMbti ?? "미선택"}
                        </span>
                    </div>
                )}
            </div>

            {/* Sticky Bottom */}
            <div className="sticky-bar">
                <button
                    className="btn-primary"
                    disabled={!bothSelected}
                    onClick={handleConfirm}
                >
                    {bothSelected
                        ? `${myMbti} × ${yourMbti} 케미 확인하기 →`
                        : "두 개를 모두 선택해주세요"}
                </button>
            </div>
        </div>
    );
}
