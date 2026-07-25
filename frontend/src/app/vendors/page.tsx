import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Vendors() {
  return (
    <>
      
{/* Standardized Sidebar */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/">
<span className="material-symbols-outlined mr-3" data-icon="dashboard">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-assistant">
<span className="material-symbols-outlined mr-3" data-icon="smart_toy">smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
{/* Active Tab: Vendors */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/vendors">
<span className="material-symbols-outlined mr-3" data-icon="storefront">storefront</span>
<span className="font-label-md text-label-md">Vendors</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/contracts">
<span className="material-symbols-outlined mr-3" data-icon="description">description</span>
<span className="font-label-md text-label-md">Contracts</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/invoices">
<span className="material-symbols-outlined mr-3" data-icon="receipt_long">receipt_long</span>
<span className="font-label-md text-label-md">Invoices</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/analytics">
<span className="material-symbols-outlined mr-3" data-icon="insert_chart">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/reports">
<span className="material-symbols-outlined mr-3" data-icon="assessment">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-agents">
<span className="material-symbols-outlined mr-3" data-icon="robot_2">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/knowledge-base">
<span className="material-symbols-outlined mr-3" data-icon="menu_book">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/administration">
<span className="material-symbols-outlined mr-3" data-icon="admin_panel_settings">admin_panel_settings</span>
<span className="font-label-md text-label-md">Administration</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="#">
<span className="material-symbols-outlined mr-3" data-icon="settings">settings</span>
<span className="font-label-md text-label-md">Settings</span>
</a>
</nav>
</aside>
{/* Standardized Header from SCREEN_6 */}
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
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" data-alt="A professional headshot of Jameson Holt" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/* Main Content Area */}
<main className="ml-[280px] mt-[64px] p-margin max-w-container_max mx-auto">
{/* Page Header & Filters */}
<section className="mb-gutter">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<nav className="flex items-center gap-2 text-on-surface-variant mb-2">
<span className="font-label-md text-label-md">Supply Chain</span>
<span className="material-symbols-outlined text-sm">chevron_right</span>
<span className="font-label-md text-label-md text-primary font-bold">Vendor Management</span>
</nav>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Vendor Management</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Direct oversight of tier-1 global logistics partners and service providers.</p>
</div>
<div className="flex items-center gap-3">
<button className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary/90 transition-all shadow-sm">
<span className="material-symbols-outlined">add</span>
                    Onboard New Vendor
                </button>
<button className="p-2 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined">download</span>
</button>
</div>
</div>
{/* Filter Bar */}
<div className="mt-8 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4 bg-surface-container-lowest rounded-xl border border-outline-variant">
<div className="relative">
<label className="block font-label-md text-label-md text-on-surface-variant mb-1 ml-1">Search Vendors</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">search</span>
<input className="w-full pl-10 pr-4 py-2 bg-surface rounded-lg border border-outline-variant text-body-md focus:ring-2 focus:ring-primary focus:border-primary" placeholder="Name or ID..." type="text"/>
</div>
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface-variant mb-1 ml-1">Country</label>
<select className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md focus:ring-2 focus:ring-primary appearance-none">
<option>All Countries</option>
<option>Denmark</option>
<option>Germany</option>
<option>USA</option>
<option>Singapore</option>
</select>
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface-variant mb-1 ml-1">Category</label>
<select className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md focus:ring-2 focus:ring-primary appearance-none">
<option>All Categories</option>
<option>Ocean Freight</option>
<option>Air Freight</option>
<option>Last Mile</option>
<option>Warehousing</option>
</select>
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface-variant mb-1 ml-1">Risk Score</label>
<select className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md focus:ring-2 focus:ring-primary appearance-none">
<option>Any Risk Level</option>
<option>Low Risk</option>
<option>Medium Risk</option>
<option>High Risk</option>
</select>
</div>
<div className="flex items-end">
<button className="w-full py-2 bg-surface-container-high text-on-secondary-container rounded-lg font-label-md text-label-md hover:bg-surface-container-highest transition-colors border border-outline-variant">
                    Clear All Filters
                </button>
</div>
</div>
</section>
{/* Data Table Container */}
<div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm">
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead className="bg-surface-container-low border-b border-outline-variant">
<tr>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Vendor Name</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Country</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Category</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Risk Score</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Rating</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Terms</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
<th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant">
{/* Row 1 */}
<tr className="vendor-row transition-colors cursor-pointer">
<td className="px-gutter py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface border border-outline-variant flex items-center justify-center p-1.5">
<div className="w-full h-full bg-cover bg-center" ></div>
</div>
<div>
<p className="font-body-lg text-body-lg font-bold text-on-surface">Maersk Logistics</p>
<p className="font-caption text-caption text-on-surface-variant">VN-9428-DNK</p>
</div>
</div>
</td>
<td className="px-gutter py-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-on-surface-variant text-lg">location_on</span>
<span className="font-body-md text-body-md">Denmark</span>
</div>
</td>
<td className="px-gutter py-4">
<span className="px-2 py-1 bg-surface-container-high rounded text-xs font-medium">Ocean Freight</span>
</td>
<td className="px-gutter py-4">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">
<span className="w-1.5 h-1.5 rounded-full bg-green-700"></span>
                                Low Risk
                            </span>
</td>
<td className="px-gutter py-4 text-primary">
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="font-bold text-body-md">4.8</span>
</div>
</td>
<td className="px-gutter py-4 font-body-md text-on-surface-variant">Net 30</td>
<td className="px-gutter py-4">
<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary-fixed text-on-primary-fixed-variant">Active</span>
</td>
<td className="px-gutter py-4 text-right">
<div className="flex items-center justify-end gap-1">
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors" title="View Details">
<span className="material-symbols-outlined">visibility</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors" title="Edit Vendor">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors" title="Chat with Contact">
<span className="material-symbols-outlined">chat</span>
</button>
</div>
</td>
</tr>
{/* Row 2 */}
<tr className="vendor-row transition-colors cursor-pointer">
<td className="px-gutter py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface border border-outline-variant flex items-center justify-center p-1.5">
<div className="w-full h-full bg-cover bg-center" ></div>
</div>
<div>
<p className="font-body-lg text-body-lg font-bold text-on-surface">DHL Global</p>
<p className="font-caption text-caption text-on-surface-variant">VN-2210-DEU</p>
</div>
</div>
</td>
<td className="px-gutter py-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-on-surface-variant text-lg">location_on</span>
<span className="font-body-md text-body-md">Germany</span>
</div>
</td>
<td className="px-gutter py-4">
<span className="px-2 py-1 bg-surface-container-high rounded text-xs font-medium">Air Freight</span>
</td>
<td className="px-gutter py-4">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">
<span className="w-1.5 h-1.5 rounded-full bg-green-700"></span>
                                Low Risk
                            </span>
</td>
<td className="px-gutter py-4 text-primary">
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="font-bold text-body-md">4.7</span>
</div>
</td>
<td className="px-gutter py-4 font-body-md text-on-surface-variant">Net 45</td>
<td className="px-gutter py-4">
<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary-fixed text-on-primary-fixed-variant">Active</span>
</td>
<td className="px-gutter py-4 text-right">
<div className="flex items-center justify-end gap-1">
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
<span className="material-symbols-outlined">visibility</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
<span className="material-symbols-outlined">chat</span>
</button>
</div>
</td>
</tr>
{/* Row 3 */}
<tr className="vendor-row transition-colors cursor-pointer">
<td className="px-gutter py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface border border-outline-variant flex items-center justify-center p-1.5">
<div className="w-full h-full bg-cover bg-center" ></div>
</div>
<div>
<p className="font-body-lg text-body-lg font-bold text-on-surface">Hapag-Lloyd</p>
<p className="font-caption text-caption text-on-surface-variant">VN-5003-DEU</p>
</div>
</div>
</td>
<td className="px-gutter py-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-on-surface-variant text-lg">location_on</span>
<span className="font-body-md text-body-md">Germany</span>
</div>
</td>
<td className="px-gutter py-4">
<span className="px-2 py-1 bg-surface-container-high rounded text-xs font-medium">Logistics</span>
</td>
<td className="px-gutter py-4">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
<span className="w-1.5 h-1.5 rounded-full bg-amber-700"></span>
                                Medium Risk
                            </span>
</td>
<td className="px-gutter py-4 text-primary">
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="font-bold text-body-md">4.5</span>
</div>
</td>
<td className="px-gutter py-4 font-body-md text-on-surface-variant">Net 30</td>
<td className="px-gutter py-4">
<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-error-container text-on-error-container">Expired</span>
</td>
<td className="px-gutter py-4 text-right">
<div className="flex items-center justify-end gap-1">
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
<span className="material-symbols-outlined">visibility</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
<span className="material-symbols-outlined">chat</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
{/* Pagination Footer */}
<div className="px-gutter py-4 flex items-center justify-between bg-surface-container-low border-t border-outline-variant">
<div className="font-body-md text-body-md text-on-surface-variant">
                Showing <span className="font-bold text-on-surface">1 - 4</span> of <span className="font-bold text-on-surface">128</span> vendors
            </div>
<div className="flex items-center gap-1">
<button className="p-2 rounded-lg border border-outline-variant hover:bg-surface transition-colors disabled:opacity-40" disabled>
<span className="material-symbols-outlined">chevron_left</span>
</button>
<button className="w-10 h-10 rounded-lg bg-primary text-on-primary font-bold">1</button>
<button className="w-10 h-10 rounded-lg hover:bg-surface transition-colors">2</button>
<button className="w-10 h-10 rounded-lg hover:bg-surface transition-colors">3</button>
<span className="px-2">...</span>
<button className="w-10 h-10 rounded-lg hover:bg-surface transition-colors">32</button>
<button className="p-2 rounded-lg border border-outline-variant hover:bg-surface transition-colors">
<span className="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</div>
{/* Dashboard Insights (Bento Grid Elements) */}
<section className="mt-margin grid grid-cols-1 md:grid-cols-3 gap-gutter">
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-4">
<div className="flex items-center justify-between">
<h3 className="font-title-lg text-title-lg text-on-surface">Compliance Health</h3>
<span className="material-symbols-outlined text-green-600">verified</span>
</div>
<div className="flex items-end gap-3 mt-2">
<span className="text-4xl font-extrabold text-on-surface">94.2%</span>
<span className="text-green-600 font-bold mb-1 flex items-center gap-1">
<span className="material-symbols-outlined text-sm">trending_up</span>
                    +2.4%
                </span>
</div>
<div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
<div className="bg-primary h-full w-[94.2%]"></div>
</div>
<p className="font-label-md text-label-md text-on-surface-variant">Across all active contracts and certifications.</p>
</div>
<div className="bg-[#0b1c30] dark:bg-[#071424] p-6 rounded-xl border border-outline-variant relative overflow-hidden group">
<div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-[120px] text-primary-fixed">smart_toy</span>
</div>
<h3 className="font-title-lg text-title-lg text-primary-fixed mb-4">Copilot Insights</h3>
<p className="text-secondary-fixed-dim text-body-md leading-relaxed relative z-10">
                "Detected potential disruption at Hamburg port. Recommend reviewing Hapag-Lloyd alternative routes for Q3 shipments."
            </p>
<button className="mt-4 px-4 py-2 bg-on-secondary-fixed-variant text-primary-fixed font-label-md text-label-md rounded-lg hover:bg-on-secondary-fixed-variant/80 transition-colors relative z-10">
                Run Analysis
            </button>
</div>
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant">
<h3 className="font-title-lg text-title-lg text-on-surface mb-4">Risk Distribution</h3>
<div className="flex items-center gap-4 h-full">
<div className="flex-1 space-y-3">
<div className="flex justify-between items-center">
<span className="font-label-md text-label-md">Low Risk</span>
<span className="font-bold">82%</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
<div className="bg-green-600 h-full w-[82%]"></div>
</div>
<div className="flex justify-between items-center">
<span className="font-label-md text-label-md">Medium Risk</span>
<span className="font-bold">14%</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
<div className="bg-amber-500 h-full w-[14%]"></div>
</div>
<div className="flex justify-between items-center">
<span className="font-label-md text-label-md">High Risk</span>
<span className="font-bold">4%</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
<div className="bg-error h-full w-[4%]"></div>
</div>
</div>
</div>
</div>
</section>
</main>


    </>
  );
}
