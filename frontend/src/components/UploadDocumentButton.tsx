"use client";

import { useState } from 'react';

export default function UploadDocumentButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        
        // Simulate API call for uploading and vectorizing document
        setTimeout(() => {
            alert("Document uploaded and indexed successfully into ChromaDB!");
            setIsOpen(false);
            setLoading(false);
        }, 1500);
    };

    return (
        <>
            <button 
                onClick={() => setIsOpen(true)}
                className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-on-primary rounded-lg font-label-md font-bold hover:opacity-90 transition-all mb-8 shadow-sm"
            >
                <span className="material-symbols-outlined text-[20px]">upload_file</span>
                Upload Documents
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 text-on-surface">
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden text-left">
                        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                            <h2 className="text-title-lg font-bold">Upload to Knowledge Base</h2>
                            <button onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-on-surface">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-label-md font-bold mb-1">Document Title</label>
                                <input required type="text" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. Q3 Vendor Policies" />
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Folder Destination</label>
                                <select required className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary">
                                    <option>General</option>
                                    <option>Contracts</option>
                                    <option>Vendor Policies</option>
                                    <option>Market Intelligence</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Files (PDF, DOCX, TXT)</label>
                                <input required type="file" multiple accept=".pdf,.docx,.txt" className="w-full px-3 py-2 bg-surface border border-dashed border-outline-variant rounded-lg focus:ring-2 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-label-md file:font-semibold file:bg-primary-container file:text-on-primary-container hover:file:bg-primary/20" />
                            </div>
                            
                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border border-outline-variant rounded-lg text-on-surface hover:bg-surface-container">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
                                    {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : null}
                                    {loading ? "Chunking & Vectorizing..." : "Upload & Vectorize"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
