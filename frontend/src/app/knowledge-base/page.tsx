import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import UploadDocumentButton from '@/components/UploadDocumentButton';

export default function KnowledgeBase({
  searchParams,
}: {
  searchParams: { folder?: string };
}) {
  const activeFolder = searchParams?.folder || 'General';
  return (
    <>
      
{/* Persistent Sidebar (Standardized from SCREEN_6) */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto">
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/">
<span className="material-symbols-outlined mr-3">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-assistant">
<span className="material-symbols-outlined mr-3">smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/vendors">
<span className="material-symbols-outlined mr-3">storefront</span>
<span className="font-label-md text-label-md">Vendors</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/contracts">
<span className="material-symbols-outlined mr-3">description</span>
<span className="font-label-md text-label-md">Contracts</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/invoices">
<span className="material-symbols-outlined mr-3">receipt_long</span>
<span className="font-label-md text-label-md">Invoices</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/analytics">
<span className="material-symbols-outlined mr-3">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/reports">
<span className="material-symbols-outlined mr-3">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-agents">
<span className="material-symbols-outlined mr-3">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
{/* Active State: Knowledge Base */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/knowledge-base">
<span className="material-symbols-outlined mr-3">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/administration">
<span className="material-symbols-outlined mr-3">admin_panel_settings</span>
<span className="font-label-md text-label-md">Administration</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="#">
<span className="material-symbols-outlined mr-3">settings</span>
<span className="font-label-md text-label-md">Settings</span>
</a>
</nav>
</aside>
{/* Main Content Shell */}
<main className="ml-[280px] min-h-screen flex flex-col">
{/* TopNavBar Shell (Standardized from SCREEN_6) */}
<header className="h-[64px] sticky top-0 z-40 bg-surface/80 backdrop-blur-md flex justify-between items-center px-gutter border-b border-outline-variant">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all" placeholder="Search knowledge base, documents, or insights..." type="text"/>
<div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1 pointer-events-none">
<kbd className="px-1.5 py-0.5 rounded bg-outline-variant/20 text-[10px] font-bold text-on-surface-variant">CMD</kbd>
<kbd className="px-1.5 py-0.5 rounded bg-outline-variant/20 text-[10px] font-bold text-on-surface-variant">K</kbd>
</div>
</div>
</div>
<div className="flex items-center space-x-4">
<ThemeToggle />
<div className="h-8 w-px bg-outline-variant mx-2"></div>
<div className="flex items-center gap-3 cursor-pointer hover:bg-surface-container-low p-1 rounded-lg transition-colors">
<div className="text-right hidden xl:block">
<p className="font-label-md text-label-md font-bold text-on-surface leading-none">Alex Stratton</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Procurement Lead</p>
</div>
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwFPI7X_fy4j89tk5tHlNNVKOxKioB1NYSEKHJucpv8VjKWioZXC4YPndjAbl5612eS7ToXG5pSEu0jLvsxMQAIbfncj-BaSWr7lAl9aHk7PSXJSGImJcfUhVofxMUkXJ2cAqS_L2BdxnL3ZO-u8J1mQlpysNF0-fQzlKFqbi8ZmKhqbTL9pBRDQNyCJvf3hc9umVtO73aluMWBhZafUU0EeHqa522k5sSOWTrtp-1BEQos-x0Ju60VzWu8pOwg5OSIfARqyNv7Gs"/>
</div>
</div>
</header>
{/* Knowledge Base Content Area */}
<div className="flex-1 flex overflow-hidden">
{/* Left Panel: Folder Structure */}
<aside className="w-72 bg-surface-container-lowest border-r border-outline-variant flex flex-col p-6">
<UploadDocumentButton />
<div className="space-y-6 overflow-y-auto">
<section>
<h3 className="font-label-md text-label-md text-outline font-bold uppercase tracking-widest mb-3">Folders</h3>
<div className="space-y-1">
<Link href="?folder=General" className={`w-full flex items-center justify-between p-2 rounded-lg font-body-md transition-colors ${activeFolder === 'General' ? 'bg-surface-container-low text-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low/50'}`}>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-[20px]">folder</span>
                                General
                            </div>
<span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10">12</span>
</Link>
<Link href="?folder=Contracts" className={`w-full flex items-center justify-between p-2 rounded-lg font-body-md transition-colors ${activeFolder === 'Contracts' ? 'bg-surface-container-low text-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low/50'}`}>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-[20px]">description</span>
                                Contracts
                            </div>
<span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-outline-variant/20">45</span>
</Link>
<Link href="?folder=Policies" className={`w-full flex items-center justify-between p-2 rounded-lg font-body-md transition-colors ${activeFolder === 'Policies' ? 'bg-surface-container-low text-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low/50'}`}>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-[20px]">policy</span>
                                Vendor Policies
                            </div>
<span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-outline-variant/20">08</span>
</Link>
<Link href="?folder=Market" className={`w-full flex items-center justify-between p-2 rounded-lg font-body-md transition-colors ${activeFolder === 'Market' ? 'bg-surface-container-low text-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low/50'}`}>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-[20px]">analytics</span>
                                Market Intelligence
                            </div>
<span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-outline-variant/20">19</span>
</Link>
</div>
</section>
<section>
<h3 className="font-label-md text-label-md text-outline font-bold uppercase tracking-widest mb-3">System Health</h3>
<div className="p-3 bg-surface-container rounded-xl space-y-3">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface-variant">Vector DB</span>
<div className="flex items-center gap-1.5">
<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
<span className="font-caption text-caption text-emerald-600 font-bold uppercase">Healthy</span>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
<span>EMBEDDING USAGE</span>
<span>84%</span>
</div>
<div className="w-full h-1.5 bg-outline-variant/30 rounded-full overflow-hidden">
<div className="w-[84%] h-full bg-primary"></div>
</div>
</div>
</div>
</section>
</div>
</aside>
{/* Main Area: Document List */}
<section className="flex-1 flex flex-col bg-surface overflow-hidden">
<div className="p-6 border-b border-outline-variant flex justify-between items-center">
<div>
<h2 className="font-title-lg text-title-lg text-on-surface">General Documents</h2>
<p className="font-body-md text-body-md text-on-surface-variant">12 files found in this category</p>
</div>
<div className="flex items-center gap-2">
<button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors"><span className="material-symbols-outlined">grid_view</span></button>
<button className="p-2 rounded-lg bg-surface-container-low text-primary transition-colors"><span className="material-symbols-outlined">list</span></button>
</div>
</div>
<div className="flex-1 overflow-y-auto px-6 py-4">
<table className="w-full text-left border-collapse">
<thead>
<tr className="border-b border-outline-variant">
<th className="py-4 font-label-md text-label-md text-outline font-bold uppercase tracking-wider">Name</th>
<th className="py-4 font-label-md text-label-md text-outline font-bold uppercase tracking-wider">Date Added</th>
<th className="py-4 font-label-md text-label-md text-outline font-bold uppercase tracking-wider text-center">Status</th>
<th className="py-4 font-label-md text-label-md text-outline font-bold uppercase tracking-wider text-center">Chunks</th>
<th className="py-4 font-label-md text-label-md text-outline font-bold uppercase tracking-wider text-right">Action</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/30">
{/* Document Row 1 */}
<tr className="group hover:bg-surface-container-low/40 transition-colors cursor-pointer">
<td className="py-4">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary-container text-[28px]">picture_as_pdf</span>
<div>
<p className="font-body-lg text-body-md font-bold text-on-surface">Global_Sourcing_Strategy_2024.pdf</p>
<p className="font-caption text-caption text-on-surface-variant">4.2 MB • PDF Document</p>
</div>
</div>
</td>
<td className="py-4 font-body-md text-body-md text-on-surface-variant">Oct 12, 2023</td>
<td className="py-4 text-center">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                                Synced
                            </span>
</td>
<td className="py-4 text-center font-body-md text-body-md text-on-surface">1,248</td>
<td className="py-4 text-right">
<button className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">more_vert</button>
</td>
</tr>
{/* Document Row 2 */}
<tr className="group hover:bg-surface-container-low/40 transition-colors cursor-pointer bg-surface-container-low/20">
<td className="py-4">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-tertiary text-[28px]">description</span>
<div>
<p className="font-body-lg text-body-md font-bold text-on-surface">Supplier_Code_of_Conduct_v2.docx</p>
<p className="font-caption text-caption text-on-surface-variant">856 KB • Word Doc</p>
</div>
</div>
</td>
<td className="py-4 font-body-md text-body-md text-on-surface-variant">Nov 03, 2023</td>
<td className="py-4 text-center">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold uppercase animate-pulse">
                                Syncing
                            </span>
</td>
<td className="py-4 text-center font-body-md text-body-md text-on-surface">412</td>
<td className="py-4 text-right">
<button className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">more_vert</button>
</td>
</tr>
{/* Document Row 3 */}
<tr className="group hover:bg-surface-container-low/40 transition-colors cursor-pointer">
<td className="py-4">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-amber-600 text-[28px]">table_chart</span>
<div>
<p className="font-body-lg text-body-md font-bold text-on-surface">Vendor_Matrix_EMEA_Region.xlsx</p>
<p className="font-caption text-caption text-on-surface-variant">2.1 MB • Excel Sheet</p>
</div>
</div>
</td>
<td className="py-4 font-body-md text-body-md text-on-surface-variant">Dec 01, 2023</td>
<td className="py-4 text-center">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                                Synced
                            </span>
</td>
<td className="py-4 text-center font-body-md text-body-md text-on-surface">3,890</td>
<td className="py-4 text-right">
<button className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">more_vert</button>
</td>
</tr>
</tbody>
</table>
</div>
</section>
{/* Right Panel: Document Preview & Metadata */}
<aside className="w-[400px] border-l border-outline-variant bg-surface-container-lowest overflow-y-auto">
<div className="p-6">
<div className="flex items-center justify-between mb-6">
<h3 className="font-title-lg text-title-lg text-on-surface">Preview</h3>
<button className="material-symbols-outlined text-on-surface-variant">close</button>
</div>
{/* Visual Thumbnail Mock */}
<div className="w-full aspect-[3/4] bg-surface-dim rounded-xl mb-6 relative overflow-hidden shadow-inner flex items-center justify-center border border-outline-variant/20">
<div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
<div className="relative z-10 flex flex-col items-center">
<span className="material-symbols-outlined text-primary text-[64px] mb-4">picture_as_pdf</span>
<p className="font-body-md text-body-md font-bold text-on-surface text-center px-8">Global Sourcing Strategy 2024</p>
</div>
</div>
<div className="space-y-6">
<section>
<h4 className="font-label-md text-label-md text-outline font-bold uppercase tracking-wider mb-3">Metadata</h4>
<div className="grid grid-cols-2 gap-4">
<div className="p-3 bg-surface-container-low rounded-lg">
<p className="font-caption text-caption text-on-surface-variant uppercase">Language</p>
<p className="font-body-md text-body-md font-bold text-on-surface">English (US)</p>
</div>
<div className="p-3 bg-surface-container-low rounded-lg">
<p className="font-caption text-caption text-on-surface-variant uppercase">Confidentiality</p>
<p className="font-body-md text-body-md font-bold text-error">Internal Only</p>
</div>
<div className="p-3 bg-surface-container-low rounded-lg">
<p className="font-caption text-caption text-on-surface-variant uppercase">Owner</p>
<p className="font-body-md text-body-md font-bold text-on-surface">Global Ops</p>
</div>
<div className="p-3 bg-surface-container-low rounded-lg">
<p className="font-caption text-caption text-on-surface-variant uppercase">Last Sync</p>
<p className="font-body-md text-body-md font-bold text-on-surface">2h ago</p>
</div>
</div>
</section>
<section>
<h4 className="font-label-md text-label-md text-outline font-bold uppercase tracking-wider mb-3">AI Insights</h4>
<div className="p-4 border-2 border-primary-container/30 rounded-xl bg-primary-container/5 relative overflow-hidden">
<div className="absolute top-0 right-0 p-2 opacity-20">
<span className="material-symbols-outlined text-[48px]">auto_awesome</span>
</div>
<p className="font-body-md text-body-md text-on-surface mb-3 italic">"This document outlines key pivot strategies for high-risk maritime routes in Q3/Q4 2024. Recommended to cross-reference with 'Suez Resilience Pack'."</p>
<button className="text-primary font-bold font-label-md text-label-md flex items-center gap-1 hover:underline">
                                Generate Executive Summary
                                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
</button>
</div>
</section>
<section className="pb-8">
<h4 className="font-label-md text-label-md text-outline font-bold uppercase tracking-wider mb-3">Tags</h4>
<div className="flex flex-wrap gap-2">
<span className="px-2 py-1 rounded bg-secondary-fixed text-on-secondary-fixed font-caption text-caption font-bold">#STRATEGY</span>
<span className="px-2 py-1 rounded bg-secondary-fixed text-on-secondary-fixed font-caption text-caption font-bold">#GLOBAL-OPS</span>
<span className="px-2 py-1 rounded bg-secondary-fixed text-on-secondary-fixed font-caption text-caption font-bold">#2024-PLANNING</span>
<button className="px-2 py-1 rounded border border-dashed border-outline-variant text-outline font-caption text-caption font-bold hover:border-primary hover:text-primary transition-colors">+ Add Tag</button>
</div>
</section>
</div>
</div>
</aside>
</div>
</main>


    </>
  );
}
