import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import AdminActionButton from '@/components/AdminActionButton';

export default function Reports() {
  return (
    <>
      
{/* Persistent Sidebar (Interconnected) */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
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
{/* Active State for Reports */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/reports">
<span className="material-symbols-outlined mr-3">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-agents">
<span className="material-symbols-outlined mr-3">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/knowledge-base">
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
{/* Header (Standardized from SCREEN_6) */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all" placeholder="Search procurement data, vendors, or AI insights..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-4">
<ThemeToggle />
<div className="h-8 w-px bg-outline-variant mx-2"></div>
<div className="flex items-center gap-3 cursor-pointer hover:bg-surface-container-low p-1 rounded-lg transition-colors">
<div className="text-right hidden xl:block">
<p className="font-label-md text-label-md font-bold text-on-surface leading-none">Jameson Holt</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Chief Procurement Officer</p>
</div>
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" data-alt="Jameson Holt profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/* Main Content */}
<main className="ml-[280px] pt-[64px] min-h-screen">
<div className="p-margin max-w-container_max mx-auto space-y-gutter">
{/* Page Header */}
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Reports Module</h2>
<p className="text-body-lg text-on-surface-variant">Configure, preview, and export high-precision procurement data.</p>
</div>
<div className="flex items-center gap-3 bg-surface-container-high rounded-lg p-1">
<button className="px-4 py-1.5 rounded text-label-md font-bold bg-surface shadow-sm text-primary">Single Report</button>
<button className="px-4 py-1.5 rounded text-label-md font-medium text-on-surface-variant hover:text-on-surface transition-colors">Scheduled Batch</button>
</div>
</div>
{/* Report Type Selection (Bento Style) */}
<div className="grid grid-cols-12 gap-6">
{/* Report Grid */}
<div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{/* Vendor Report */}
<div className="glass-card p-6 rounded-xl hover:shadow-lg transition-all group cursor-pointer border-l-4 border-l-primary active:scale-[0.98]">
<div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
<span className="material-symbols-outlined">storefront</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">Vendor Report</h3>
<p className="text-body-md text-on-surface-variant mt-2">Comprehensive performance, compliance, and spend analysis per vendor.</p>
</div>
{/* Risk Report */}
<div className="glass-card p-6 rounded-xl hover:shadow-lg transition-all group cursor-pointer active:scale-[0.98]">
<div className="w-12 h-12 rounded-lg bg-error-container/20 flex items-center justify-center mb-4 text-error group-hover:bg-error group-hover:text-on-error transition-all">
<span className="material-symbols-outlined">warning</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">Risk Report</h3>
<p className="text-body-md text-on-surface-variant mt-2">Identify supply chain vulnerabilities and financial exposure alerts.</p>
</div>
{/* Procurement Summary */}
<div className="glass-card p-6 rounded-xl hover:shadow-lg transition-all group cursor-pointer active:scale-[0.98]">
<div className="w-12 h-12 rounded-lg bg-tertiary-container/20 flex items-center justify-center mb-4 text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary transition-all">
<span className="material-symbols-outlined">summarize</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">Summary</h3>
<p className="text-body-md text-on-surface-variant mt-2">High-level executive overview of total spend and departmental usage.</p>
</div>
{/* AI Usage Report */}
<div className="glass-card p-6 rounded-xl hover:shadow-lg transition-all group cursor-pointer active:scale-[0.98]">
<div className="w-12 h-12 rounded-lg bg-secondary-container/20 flex items-center justify-center mb-4 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all">
<span className="material-symbols-outlined">smart_toy</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">AI Usage</h3>
<p className="text-body-md text-on-surface-variant mt-2">Track Copilot interactions, efficiency gains, and autonomous decisions.</p>
</div>
{/* Monthly Analytics */}
<div className="glass-card p-6 rounded-xl hover:shadow-lg transition-all group cursor-pointer active:scale-[0.98]">
<div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center mb-4 text-on-surface group-hover:bg-on-surface group-hover:text-surface transition-all">
<span className="material-symbols-outlined">query_stats</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">Analytics</h3>
<p className="text-body-md text-on-surface-variant mt-2">Deep-dive into month-over-month trends and predictive modeling.</p>
</div>
{/* Custom Report Placeholder */}
<div className="glass-card p-6 rounded-xl border-dashed border-2 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary transition-colors">
<span className="material-symbols-outlined text-outline-variant group-hover:text-primary text-4xl mb-2">add_circle</span>
<p className="text-label-md font-bold text-on-surface-variant group-hover:text-primary">Create Custom View</p>
</div>
</div>
{/* Recent Reports Sidebar */}
<div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
<div className="glass-card rounded-xl p-6 flex flex-col h-full bg-surface-container-lowest">
<div className="flex items-center justify-between mb-6">
<h3 className="font-title-lg text-title-lg text-on-surface">Recent History</h3>
<button className="text-label-md text-primary font-bold hover:underline">View All</button>
</div>
<div className="space-y-4 flex-1">
<div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-red-100 flex items-center justify-center text-red-600">
<span className="material-symbols-outlined" >picture_as_pdf</span>
</div>
<div>
<p className="text-body-md font-bold text-on-surface">Q3_Vendor_Compliance.pdf</p>
<p className="text-caption text-on-surface-variant">2 mins ago • 4.2 MB</p>
</div>
</div>
<span className="material-symbols-outlined text-outline-variant group-hover:text-primary cursor-pointer">download</span>
</div>
<div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-green-100 flex items-center justify-center text-green-600">
<span className="material-symbols-outlined" >table_chart</span>
</div>
<div>
<p className="text-body-md font-bold text-on-surface">Risk_Exposure_Matrix.xlsx</p>
<p className="text-caption text-on-surface-variant">Yesterday • 1.8 MB</p>
</div>
</div>
<span className="material-symbols-outlined text-outline-variant group-hover:text-primary cursor-pointer">download</span>
</div>
<div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center text-blue-600">
<span className="material-symbols-outlined" >data_object</span>
</div>
<div>
<p className="text-body-md font-bold text-on-surface">Inventory_API_Dump.json</p>
<p className="text-caption text-on-surface-variant">2 days ago • 12.5 MB</p>
</div>
</div>
<span className="material-symbols-outlined text-outline-variant group-hover:text-primary cursor-pointer">download</span>
</div>
</div>
</div>
</div>
</div>
{/* Configuration & Preview Section */}
<div className="grid grid-cols-12 gap-6">
{/* Configuration Panel */}
<div className="col-span-12 xl:col-span-4 space-y-6">
<div className="glass-card rounded-xl p-8 bg-surface-container-lowest">
<h3 className="font-title-lg text-title-lg text-on-surface mb-6">Report Configuration</h3>
<div className="space-y-5">
<div>
<label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Date Range</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">calendar_today</span>
<select className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-body-md focus:ring-2 focus:ring-primary appearance-none">
<option>Last 30 Days</option>
<option>Quarter to Date</option>
<option>Year to Date</option>
<option>Custom Range</option>
</select>
</div>
</div>
<div>
<label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Select Vendors</label>
<div className="flex flex-wrap gap-2 mb-2">
<span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded text-caption font-bold flex items-center gap-1">Global Shippers <span className="material-symbols-outlined text-[14px] cursor-pointer">close</span></span>
<span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded text-caption font-bold flex items-center gap-1">Atlas Logistics <span className="material-symbols-outlined text-[14px] cursor-pointer">close</span></span>
</div>
<button className="w-full text-left bg-surface-container-low border border-outline-variant border-dashed rounded-lg px-4 py-2 text-body-md text-on-surface-variant hover:border-primary transition-colors">
                                    + Add Vendor Filters
                                </button>
</div>
<div>
<label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Detail Level</label>
<div className="grid grid-cols-3 gap-2">
<button className="py-2 text-label-md rounded border border-outline-variant hover:border-primary hover:text-primary transition-colors">Standard</button>
<button className="py-2 text-label-md rounded border border-primary bg-primary text-on-primary font-bold">In-Depth</button>
<button className="py-2 text-label-md rounded border border-outline-variant hover:border-primary hover:text-primary transition-colors">Raw</button>
</div>
</div>
<div>
<label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Export Format</label>
<div className="flex gap-4">
<label className="flex items-center gap-2 cursor-pointer group">
<input defaultChecked className="text-primary focus:ring-primary h-4 w-4" name="format" type="radio"/>
<span className="text-body-md group-hover:text-primary">PDF</span>
</label>
<label className="flex items-center gap-2 cursor-pointer group">
<input className="text-primary focus:ring-primary h-4 w-4" name="format" type="radio"/>
<span className="text-body-md group-hover:text-primary">Excel</span>
</label>
<label className="flex items-center gap-2 cursor-pointer group">
<input className="text-primary focus:ring-primary h-4 w-4" name="format" type="radio"/>
<span className="text-body-md group-hover:text-primary">JSON</span>
</label>
</div>
</div>
<div className="pt-4 border-t border-outline-variant">
<div className="flex items-center justify-between mb-6">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary" >auto_awesome</span>
<span className="text-body-md font-bold">AI Insights Enhancement</span>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input defaultChecked className="sr-only peer" type="checkbox" value=""/>
<div className="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<AdminActionButton label="Generate and Export" icon="rocket_launch" successMessage="Report successfully generated and exported to PDF!" styleClass="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-title-lg justify-center hover:bg-opacity-90 transition-all shadow-lg active:scale-95" timeoutMs={3000} />
<p className="text-caption text-center text-on-surface-variant mt-3">Estimated processing time: <span className="font-bold">3 seconds</span></p>
</div>
</div>
</div>
</div>
{/* Preview Area */}
<div className="col-span-12 xl:col-span-8">
<div className="glass-card rounded-xl h-full flex flex-col overflow-hidden bg-surface-container-lowest">
<div className="px-8 py-4 bg-surface-container border-b border-outline-variant flex items-center justify-between">
<span className="text-label-md font-bold text-on-surface-variant uppercase tracking-widest">Live Report Preview</span>
<div className="flex gap-2">
<span className="w-3 h-3 rounded-full bg-outline-variant/30"></span>
<span className="w-3 h-3 rounded-full bg-outline-variant/30"></span>
<span className="w-3 h-3 rounded-full bg-outline-variant/30"></span>
</div>
</div>
<div className="flex-1 p-10 bg-white overflow-y-auto custom-scrollbar min-h-[600px]">
{/* Report Draft Content */}
<div className="max-w-3xl mx-auto space-y-10">
<div className="flex justify-between items-start border-b-4 border-primary pb-6">
<div>
<h1 className="font-display-lg text-[32px] font-bold text-on-surface">Vendor Risk &amp; Performance Matrix</h1>
<p className="text-body-md text-on-surface-variant">Generated: Oct 24, 2023 • Prepared by AI Copilot</p>
</div>
<div className="p-2 bg-[#0b1c30] dark:bg-[#071424] rounded-lg">
<h4 className="text-primary-fixed font-bold text-xs">AI Procurement</h4>
</div>
</div>
<div className="grid grid-cols-3 gap-6">
<div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant">
<p className="text-label-md text-on-surface-variant uppercase">Total Spend Managed</p>
<p className="text-headline-md font-extrabold text-on-surface mt-1">$4.2M</p>
<p className="text-caption text-green-600 mt-1">↑ 12% vs last month</p>
</div>
<div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant">
<p className="text-label-md text-on-surface-variant uppercase">Critical Risks Found</p>
<p className="text-headline-md font-extrabold text-error mt-1">03</p>
<p className="text-caption text-error mt-1">Immediate action required</p>
</div>
<div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant">
<p className="text-label-md text-on-surface-variant uppercase">AI Optimization</p>
<p className="text-headline-md font-extrabold text-primary mt-1">+$420k</p>
<p className="text-caption text-primary mt-1">Detected savings potential</p>
</div>
</div>
<div className="space-y-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary">analytics</span>
<h4 className="font-title-lg text-title-lg text-on-surface">Spend Distribution by Category</h4>
</div>
<div className="w-full h-48 bg-surface-container-lowest border-2 border-dashed border-outline-variant rounded-xl flex items-center justify-center relative overflow-hidden group">
<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
<div className="relative text-center">
<span className="material-symbols-outlined text-outline-variant text-4xl group-hover:scale-110 transition-transform">bar_chart</span>
<p className="text-body-md text-on-surface-variant mt-2 italic">Data visualization will render here...</p>
</div>
</div>
</div>
<div className="p-6 bg-primary-container/10 border-l-4 border-primary rounded-r-xl">
<div className="flex items-center gap-2 mb-2">
<span className="material-symbols-outlined text-primary">auto_awesome</span>
<p className="text-label-md font-bold text-primary uppercase">Copilot Strategic Insight</p>
</div>
<p className="text-body-md text-on-surface italic">"Based on current market volatility and vendor performance indices, consolidating Tier 2 logistics contracts into Global Shippers could yield a 15% reduction in shipping overhead by Q1."</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</main>
{/* Floating Action for AI (Standardized from SCREEN_6) */}
<button className="fixed bottom-8 right-8 w-14 h-14 bg-[#0b1c30] dark:bg-[#071424] text-primary-fixed rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
<span className="material-symbols-outlined text-3xl" >smart_toy</span>
</button>


    </>
  );
}
