"use client";

import { useState } from 'react';

export default function ExportInvoicesButton() {
    const [loading, setLoading] = useState(false);

    const handleExport = async () => {
        setLoading(true);
        try {
            const res = await fetch("http://127.0.0.1:8000/invoices/");
            if (!res.ok) throw new Error("Failed to fetch");
            
            const invoices = await res.json();
            
            // Convert to CSV
            const headers = ["ID", "Invoice Number", "Vendor ID", "Amount Due", "Due Date", "Status"];
            const csvRows = [
                headers.join(","),
                ...invoices.map((inv: any) => [
                    inv.id,
                    inv.invoice_number,
                    inv.vendor_id,
                    inv.amount_due,
                    inv.due_date,
                    inv.status
                ].join(","))
            ];
            
            const csvData = csvRows.join("\n");
            const blob = new Blob([csvData], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);
            
            const a = document.createElement("a");
            a.href = url;
            a.download = `invoices_export_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            
            alert("Report exported successfully!");
        } catch (error) {
            alert("Failed to export report.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button 
            onClick={handleExport}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 border border-outline-variant text-on-surface-variant font-label-md rounded-lg hover:bg-surface-container-low transition-colors shadow-sm disabled:opacity-50"
        >
            <span className="material-symbols-outlined text-[20px]">
                {loading ? "sync" : "download"}
            </span>
            {loading ? "Exporting..." : "Export Report"}
        </button>
    );
}
