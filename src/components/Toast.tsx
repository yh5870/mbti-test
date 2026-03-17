"use client";

import { useEffect, useState } from "react";

interface ToastProps {
    message: string;
    visible: boolean;
}

export default function Toast({ message, visible }: ToastProps) {
    if (!visible) return null;
    return (
        <div
            className="toast"
            style={{
                animation: "fadeInUp 200ms ease",
            }}
        >
            {message}
        </div>
    );
}

export function useToast() {
    const [toast, setToast] = useState({ message: "", visible: false });

    const showToast = (message: string, duration = 2000) => {
        setToast({ message, visible: true });
        setTimeout(() => setToast({ message: "", visible: false }), duration);
    };

    return { toast, showToast };
}
