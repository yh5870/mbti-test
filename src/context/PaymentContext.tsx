"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface PaymentContextType {
    unlockedPairs: string[];
    unlock: (pairId: string) => void;
    isUnlocked: (pairId: string) => boolean;
}

const PaymentContext = createContext<PaymentContextType | null>(null);

const STORAGE_KEY = "mbti_unlocked_pairs";

export function PaymentProvider({ children }: { children: ReactNode }) {
    const [unlockedPairs, setUnlockedPairs] = useState<string[]>([]);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setUnlockedPairs(JSON.parse(saved));
        } catch { }
    }, []);

    const unlock = (pairId: string) => {
        setUnlockedPairs((prev) => {
            const next = prev.includes(pairId) ? prev : [...prev, pairId];
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch { }
            return next;
        });
    };

    const isUnlocked = (pairId: string) => unlockedPairs.includes(pairId);

    return (
        <PaymentContext.Provider value={{ unlockedPairs, unlock, isUnlocked }}>
            {children}
        </PaymentContext.Provider>
    );
}

export function usePayment() {
    const ctx = useContext(PaymentContext);
    if (!ctx) throw new Error("usePayment must be used within PaymentProvider");
    return ctx;
}
