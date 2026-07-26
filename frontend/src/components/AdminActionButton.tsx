"use client";

import { useState } from 'react';

export default function AdminActionButton({ 
    label, 
    icon, 
    successMessage, 
    styleClass,
    timeoutMs = 1000
}: { 
    label: string, 
    icon: string, 
    successMessage: string,
    styleClass: string,
    timeoutMs?: number
}) {
    const [loading, setLoading] = useState(false);

    const handleClick = () => {
        setLoading(true);
        setTimeout(() => {
            alert(successMessage);
            setLoading(false);
        }, timeoutMs);
    };

    return (
        <button 
            onClick={handleClick}
            disabled={loading}
            className={`${styleClass} disabled:opacity-50 flex items-center gap-2`}
        >
            <span className={`material-symbols-outlined text-[20px] ${loading ? 'animate-spin' : ''}`}>
                {loading ? 'sync' : icon}
            </span>
            {loading ? 'Processing...' : label}
        </button>
    );
}
