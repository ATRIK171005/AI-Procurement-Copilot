"use client";

import { useState } from 'react';

export default function ExportVendorsButton() {
    const [loading, setLoading] = useState(false);

    const handleExport = async () => {
        setLoading(true);
        try {
            const res = await fetch("http://127.0.0.1:8000/vendors/");
            if (!res.ok) throw new Error("Failed to fetch");
            
            const vendors = await res.json();
            
            const headers = ["ID", "Name", "Contact Email", "Payment Terms", "Rating", "Risk Score", "Total Spend"];
            const csvRows = [
                headers.join(","),
                ...vendors.map((v: any) => [
                    v.id,
                    `"${v.name}"`,
                    v.contact_email,
                    v.payment_terms,
                    v.rating || "N/A",
                    v.risk_score || "N/A",
                    v.total_spend || 0
                ].join(","))
            ];
            
            const csvData = csvRows.join("\n");
            const blob = new Blob([csvData], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);
            
            const a = document.createElement("a");
            a.href = url;
            a.download = `vendors_export_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            
            alert("Vendors exported successfully!");
        } catch (error) {
            alert("Failed to export vendors.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button 
            onClick={handleExport}
            disabled={loading}
            className="p-2 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors disabled:opacity-50"
            title="Export Vendors as CSV"
        >
            <span className={`material-symbols-outlined ${loading ? 'animate-spin' : ''}`}>
                {loading ? 'sync' : 'download'}
            </span>
        </button>
    );
}
