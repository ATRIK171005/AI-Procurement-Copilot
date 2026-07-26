"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OnboardVendorButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name') as string,
            contact_email: formData.get('email') as string,
            payment_terms: formData.get('terms') as string,
        };

        try {
            const res = await fetch("http://127.0.0.1:8000/vendors/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert("Vendor onboarded successfully!");
                setIsOpen(false);
                router.refresh(); // Refresh Server Components data
            } else {
                alert("Failed to onboard vendor.");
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
                className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary/90 transition-all shadow-sm"
            >
                <span className="material-symbols-outlined">add</span>
                Onboard New Vendor
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
                        <div className="p-6 border-b border-outline-variant flex justify-between items-center">
                            <h2 className="text-title-lg font-bold">Onboard New Vendor</h2>
                            <button onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-on-surface">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-label-md font-bold mb-1">Company Name</label>
                                <input required name="name" type="text" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="e.g. Acme Corp" />
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Contact Email</label>
                                <input required name="email" type="email" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary" placeholder="sales@acme.com" />
                            </div>
                            <div>
                                <label className="block text-label-md font-bold mb-1">Payment Terms</label>
                                <select required name="terms" className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary">
                                    <option value="Net 30">Net 30</option>
                                    <option value="Net 60">Net 60</option>
                                    <option value="Net 90">Net 90</option>
                                    <option value="Due on Receipt">Due on Receipt</option>
                                </select>
                            </div>
                            
                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border border-outline-variant rounded-lg text-on-surface hover:bg-surface-container">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
                                    {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : null}
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
