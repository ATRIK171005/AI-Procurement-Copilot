"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UploadInvoiceButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData(e.currentTarget);
        const data = {
            vendor_id: parseInt(formData.get('vendor_id') as string, 10),
            invoice_number: formData.get('invoice_number') as string,
            amount_due: parseFloat(formData.get('amount_due') as string),
            due_date: formData.get('due_date') as string,
            status: formData.get('status') as string,
        };

        try {
            const res = await fetch("http://127.0.0.1:8000/invoices/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert("Invoice processed successfully!");
                setIsOpen(false);
                router.refresh();
            } else {
                alert("Failed to process invoice.");
            }
        } catch (error) {
            alert("Network error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button 
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity shadow-sm"
            >
                <span className="material-symbols-outlined text-[18px]">upload_file</span>
                Upload Invoice
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
                        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                            <h2 className="text-title-lg font-bold">Process New Invoice</h2>
                            <button onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-on-surface">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-label-md font-bold mb-1">Invoice Number</label>
                                <input required name="invoice_number" type="text" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. INV-2024-001" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-label-md font-bold mb-1">Vendor ID</label>
                                    <input required name="vendor_id" type="number" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. 1" />
                                </div>
                                <div>
                                    <label className="block text-label-md font-bold mb-1">Amount Due ($)</label>
                                    <input required name="amount_due" type="number" step="0.01" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. 1500.00" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-label-md font-bold mb-1">Due Date</label>
                                    <input required name="due_date" type="date" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" />
                                </div>
                                <div>
                                    <label className="block text-label-md font-bold mb-1">Status</label>
                                    <select required name="status" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary">
                                        <option value="Unpaid">Unpaid</option>
                                        <option value="Approved">Approved</option>
                                        <option value="Paid">Paid</option>
                                        <option value="Overdue">Overdue</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Invoice Document (PDF)</label>
                                <input type="file" accept=".pdf,.png,.jpg" className="w-full px-3 py-2 bg-surface border border-dashed border-outline-variant rounded-lg focus:ring-2 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-label-md file:font-semibold file:bg-primary-container file:text-on-primary-container hover:file:bg-primary/20" />
                            </div>
                            
                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border border-outline-variant rounded-lg text-on-surface hover:bg-surface-container">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
                                    {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : null}
                                    Process Invoice
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
