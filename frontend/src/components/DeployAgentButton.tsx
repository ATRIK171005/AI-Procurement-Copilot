"use client";

import { useState } from 'react';

export default function DeployAgentButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        
        // Simulate API call to deploy agent
        setTimeout(() => {
            alert("New specialized AI Agent deployed successfully to your cluster!");
            setIsOpen(false);
            setLoading(false);
        }, 1500);
    };

    return (
        <>
            <button 
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-5 py-2 bg-primary text-on-primary font-label-md rounded-lg shadow-sm hover:opacity-90 transition-all"
            >
                <span className="material-symbols-outlined text-[18px]">add</span>
                Deploy New Agent
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden text-left">
                        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                            <h2 className="text-title-lg font-bold">Deploy Specialized Agent</h2>
                            <button onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-on-surface">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-label-md font-bold mb-1">Agent Name</label>
                                <input required type="text" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. Contract Compliance Agent" />
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Base Model</label>
                                <select required className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary">
                                    <option>Nemotron-3-Ultra</option>
                                    <option>GPT-4o</option>
                                    <option>Claude 3.5 Sonnet</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Primary Skillset (Tools)</label>
                                <div className="space-y-2 mt-2">
                                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary" defaultChecked /> SQL Database Access</label>
                                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary" defaultChecked /> Vector DB Retrieval (RAG)</label>
                                    <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary" /> Web Search</label>
                                </div>
                            </div>
                            
                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border border-outline-variant rounded-lg text-on-surface hover:bg-surface-container">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
                                    {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : null}
                                    {loading ? "Deploying..." : "Deploy Agent"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
