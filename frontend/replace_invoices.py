import os
import re

path = r'C:\Users\Atrik Samanta\AI-Procurement-Copilot\frontend\src\app\invoices\page.tsx'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

target_start = '<tbody className="divide-y divide-outline-variant">'
target_end = '</tbody>'

replacement = """<tbody className="divide-y divide-outline-variant">
{invoices.length === 0 ? (
    <tr><td colSpan={6} className="px-6 py-8 text-center text-on-surface-variant">No invoices found.</td></tr>
) : (
    invoices.map((inv: any) => {
        let statusClass = "bg-surface-container-highest/50 text-on-surface-variant";
        let statusIcon = "bg-outline";
        if (inv.status === "Overdue") {
            statusClass = "bg-error-container/20 text-error";
            statusIcon = "bg-error";
        } else if (inv.status === "Approved") {
            statusClass = "bg-secondary-container/30 text-on-secondary-container";
            statusIcon = "bg-secondary";
        }
        
        return (
            <tr key={inv.id} className="table-row-hover transition-colors group">
            <td className="px-6 py-4">
            <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <div className="flex flex-col">
            <span className="font-body-md font-bold">Vendor {inv.vendor_id}</span>
            <span className="font-caption text-on-surface-variant">{inv.invoice_number}</span>
            </div>
            </div>
            </td>
            <td className="px-6 py-4 font-bold">${inv.amount_due.toLocaleString()}</td>
            <td className={`px-6 py-4 ${inv.status === "Overdue" ? 'text-error font-bold' : 'text-on-surface-variant'}`}>
                {inv.due_date ? new Date(inv.due_date).toLocaleDateString() : 'N/A'}
            </td>
            <td className="px-6 py-4">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-md ${statusClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusIcon}`}></span>
                                            {inv.status}
                                        </span>
            </td>
            <td className="px-6 py-4">
            <span className="inline-flex items-center px-2 py-0.5 rounded font-label-md bg-surface-container text-on-surface-variant">Medium</span>
            </td>
            <td className="px-6 py-4 text-right">
            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
            <button className="p-1.5 hover:bg-primary/10 rounded-full text-primary"><span className="material-symbols-outlined text-[20px]">check</span></button>
            <button className="p-1.5 hover:bg-error/10 rounded-full text-error"><span className="material-symbols-outlined text-[20px]">flag</span></button>
            </div>
            </td>
            </tr>
        )
    })
)}
</tbody>"""

# Find the indices
start_idx = content.find(target_start)
end_idx = content.find(target_end, start_idx) + len(target_end)

if start_idx != -1 and end_idx != -1:
    new_content = content[:start_idx] + replacement + content[end_idx:]
    with open(path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Invoices map replaced successfully!")
else:
    print("Could not find tbody target!")
