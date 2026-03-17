"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface SelectionState {
    myMbti: string | null;
    yourMbti: string | null;
    naturalInput: string;
}

interface SelectionContextType extends SelectionState {
    setMyMbti: (v: string | null) => void;
    setYourMbti: (v: string | null) => void;
    setNaturalInput: (v: string) => void;
    reset: () => void;
}

const SelectionContext = createContext<SelectionContextType | null>(null);

export function SelectionProvider({ children }: { children: ReactNode }) {
    const [myMbti, setMyMbti] = useState<string | null>(null);
    const [yourMbti, setYourMbti] = useState<string | null>(null);
    const [naturalInput, setNaturalInput] = useState("");

    const reset = () => {
        setMyMbti(null);
        setYourMbti(null);
        setNaturalInput("");
    };

    return (
        <SelectionContext.Provider
            value={{ myMbti, yourMbti, naturalInput, setMyMbti, setYourMbti, setNaturalInput, reset }}
        >
            {children}
        </SelectionContext.Provider>
    );
}

export function useSelection() {
    const ctx = useContext(SelectionContext);
    if (!ctx) throw new Error("useSelection must be used within SelectionProvider");
    return ctx;
}
