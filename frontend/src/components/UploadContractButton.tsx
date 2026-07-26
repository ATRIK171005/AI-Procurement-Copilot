"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UploadContractButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData(e.currentTarget);
        const data = {
            vendor_id: parseInt(formData.get('vendor_id') as string, 10),
            title: formData.get('title') as string,
            start_date: formData.get('start_date') as string,
            end_date: formData.get('end_date') as string,
            file_url: "/uploads/dummy.pdf",
        };

        try {
            const res = await fetch("http://127.0.0.1:8000/contracts/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert("Contract uploaded successfully!");
                setIsOpen(false);
                router.refresh();
            } else {
                alert("Failed to upload contract.");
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
                className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md hover:opacity-90 transition-opacity shadow-sm"
            >
                <span className="material-symbols-outlined" data-icon="upload_file">upload_file</span>
                <span>Upload New Contract</span>
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
                        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                            <h2 className="text-title-lg font-bold">Upload Contract</h2>
                            <button onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-on-surface">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-label-md font-bold mb-1">Contract Title</label>
                                <input required name="title" type="text" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. 2026 Cloud Services Agreement" />
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Vendor ID</label>
                                <input required name="vendor_id" type="number" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. 1" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-label-md font-bold mb-1">Start Date</label>
                                    <input required name="start_date" type="date" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" />
                                </div>
                                <div>
                                    <label className="block text-label-md font-bold mb-1">End Date</label>
                                    <input required name="end_date" type="date" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Document (PDF/DOCX)</label>
                                <input type="file" accept=".pdf,.docx" className="w-full px-3 py-2 bg-surface border border-dashed border-outline-variant rounded-lg focus:ring-2 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-label-md file:font-semibold file:bg-primary-container file:text-on-primary-container hover:file:bg-primary/20" />
                            </div>
                            
                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border border-outline-variant rounded-lg text-on-surface hover:bg-surface-container">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
                                    {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : null}
                                    Upload & Analyze
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
