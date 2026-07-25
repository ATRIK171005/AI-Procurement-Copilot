import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Invoices() {
  return (
    <>
      
{/* Persistent Sidebar */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/">
<span className="material-symbols-outlined mr-3">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/ai-assistant">
<span className="material-symbols-outlined mr-3">smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/vendors">
<span className="material-symbols-outlined mr-3">storefront</span>
<span className="font-label-md text-label-md">Vendors</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/contracts">
<span className="material-symbols-outlined mr-3">description</span>
<span className="font-label-md text-label-md">Contracts</span>
</a>
{/* Active: Invoices */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/invoices">
<span className="material-symbols-outlined mr-3">receipt_long</span>
<span className="font-label-md text-label-md">Invoices</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/analytics">
<span className="material-symbols-outlined mr-3">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/reports">
<span className="material-symbols-outlined mr-3">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/ai-agents">
<span className="material-symbols-outlined mr-3">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/knowledge-base">
<span className="material-symbols-outlined mr-3">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="/administration">
<span className="material-symbols-outlined mr-3">admin_panel_settings</span>
<span className="font-label-md text-label-md">Administration</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg" href="#">
<span className="material-symbols-outlined mr-3">settings</span>
<span className="font-label-md text-label-md">Settings</span>
</a>
</nav>
<div className="mt-auto border-t border-outline-variant pt-4 flex items-center gap-3 px-4">
<div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold">JD</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-primary-fixed-dim">John Doe</span>
<span className="font-caption text-caption text-secondary-fixed-dim/70">Procurement Lead</span>
</div>
</div>
</aside>
{/* Header */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all" placeholder="Search invoices, vendors, or agents..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-4">
<ThemeToggle />
<div className="h-8 w-px bg-outline-variant mx-2"></div>
<div className="flex items-center gap-3">
<span className="font-label-md text-label-md text-on-surface hidden lg:block">AI Procurement Copilot</span>
</div>
</div>
</header>
{/* Main Content Area */}
<main className="ml-[280px] pt-[64px] min-h-screen p-margin max-w-container_max mx-auto">
{/* Page Header */}
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Invoice Dashboard</h2>
<p className="text-body-lg text-on-surface-variant">Real-time procurement oversight &amp; payment cycles.</p>
</div>
<div className="flex gap-3">
<button className="flex items-center gap-2 px-4 py-2.5 border border-outline text-on-surface font-label-md rounded-lg hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined text-[20px]">download</span>
                Export Report
            </button>
<button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary font-label-md rounded-lg hover:opacity-90 transition-opacity shadow-sm">
<span className="material-symbols-outlined text-[20px]">add</span>
                Upload Invoice
            </button>
</div>
</div>
{/* KPI Cards Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
{/* Pending */}
<div className="scandinavian-card p-6 flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Pending Invoices</span>
<div className="p-2 bg-primary-container/20 rounded-lg text-primary">
<span className="material-symbols-outlined">pending_actions</span>
</div>
</div>
<div className="mt-4">
<h3 className="font-headline-md text-headline-md font-bold">$142,500.00</h3>
<div className="flex items-center gap-1 mt-1">
<span className="font-label-md text-label-md text-primary font-bold">24 Invoices</span>
<span className="font-caption text-caption text-on-surface-variant">• Next batch in 4h</span>
</div>
</div>
</div>
{/* Approved */}
<div className="scandinavian-card p-6 flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Approved</span>
<div className="p-2 bg-tertiary-container/20 rounded-lg text-tertiary">
<span className="material-symbols-outlined">check_circle</span>
</div>
</div>
<div className="mt-4">
<h3 className="font-headline-md text-headline-md font-bold">$89,210.40</h3>
<div className="flex items-center gap-1 mt-1">
<span className="font-label-md text-label-md text-tertiary font-bold">12 Invoices</span>
<span className="font-caption text-caption text-on-surface-variant">• Queued for payment</span>
</div>
</div>
</div>
{/* Overdue */}
<div className="scandinavian-card p-6 flex flex-col justify-between border-l-4 border-l-error">
<div className="flex justify-between items-start">
<span className="font-label-md text-label-md text-error uppercase tracking-wider font-bold">Overdue</span>
<div className="p-2 bg-error-container/40 rounded-lg text-error">
<span className="material-symbols-outlined" >warning</span>
</div>
</div>
<div className="mt-4">
<h3 className="font-headline-md text-headline-md font-bold text-error">$12,440.00</h3>
<div className="flex items-center gap-1 mt-1">
<span className="font-label-md text-label-md text-error font-bold">3 Invoices</span>
<span className="font-caption text-caption text-on-surface-variant">• Action required</span>
</div>
</div>
</div>
{/* Paid */}
<div className="scandinavian-card p-6 flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Paid (This Month)</span>
<div className="p-2 bg-on-secondary-fixed-variant/10 rounded-lg text-on-secondary-fixed-variant">
<span className="material-symbols-outlined">payments</span>
</div>
</div>
<div className="mt-4">
<h3 className="font-headline-md text-headline-md font-bold">$648,300.25</h3>
<div className="flex items-center gap-1 mt-1">
<span className="text-primary flex items-center gap-1 font-bold text-label-md">
<span className="material-symbols-outlined text-[14px]">trending_up</span>
                        12%
                    </span>
<span className="font-caption text-caption text-on-surface-variant">vs last month</span>
</div>
</div>
</div>
</div>
{/* Charts Section */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
{/* Monthly Spend Bar Chart */}
<div className="lg:col-span-2 scandinavian-card p-6">
<div className="flex justify-between items-center mb-8">
<h3 className="font-title-lg text-title-lg">Monthly Spend Analysis</h3>
<select className="bg-surface-container-low border-none text-label-md rounded-lg py-1 px-3">
<option>Last 6 Months</option>
<option>Year to Date</option>
</select>
</div>
<div className="flex items-end justify-between h-[220px] gap-4 px-2">
<div className="flex flex-col items-center flex-1 group">
<div className="w-full bg-surface-container-high group-hover:bg-primary-container rounded-t-lg transition-all duration-300 h-[60%]"></div>
<span className="font-caption text-caption text-on-surface-variant mt-2">Jan</span>
</div>
<div className="flex flex-col items-center flex-1 group">
<div className="w-full bg-surface-container-high group-hover:bg-primary-container rounded-t-lg transition-all duration-300 h-[45%]"></div>
<span className="font-caption text-caption text-on-surface-variant mt-2">Feb</span>
</div>
<div className="flex flex-col items-center flex-1 group">
<div className="w-full bg-surface-container-high group-hover:bg-primary-container rounded-t-lg transition-all duration-300 h-[85%]"></div>
<span className="font-caption text-caption text-on-surface-variant mt-2">Mar</span>
</div>
<div className="flex flex-col items-center flex-1 group">
<div className="w-full bg-surface-container-high group-hover:bg-primary-container rounded-t-lg transition-all duration-300 h-[70%]"></div>
<span className="font-caption text-caption text-on-surface-variant mt-2">Apr</span>
</div>
<div className="flex flex-col items-center flex-1 group">
<div className="w-full bg-primary rounded-t-lg h-[95%]"></div>
<span className="font-caption text-caption text-on-surface-variant mt-2 font-bold text-on-surface">May</span>
</div>
<div className="flex flex-col items-center flex-1 group">
<div className="w-full bg-surface-container-low rounded-t-lg h-[20%] border-t-2 border-dashed border-primary/40"></div>
<span className="font-caption text-caption text-on-surface-variant mt-2">Jun (Est)</span>
</div>
</div>
</div>
{/* Donut Chart */}
<div className="scandinavian-card p-6">
<h3 className="font-title-lg text-title-lg mb-6">Department Distribution</h3>
<div className="flex flex-col items-center justify-center">
<div className="relative w-44 h-44 mb-6">
<svg className="w-full h-full transform -rotate-90">
<circle cx="88" cy="88" fill="transparent" r="72" stroke="#e5eeff" stroke-width="16"></circle>
<circle cx="88" cy="88" fill="transparent" r="72" stroke="#006781" stroke-dasharray="210 452" stroke-width="16"></circle>
<circle cx="88" cy="88" fill="transparent" r="72" stroke="#42b0d5" stroke-dasharray="100 452" stroke-dashoffset="-210" stroke-width="16"></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="font-headline-md text-headline-md font-bold">42%</span>
<span className="text-[10px] text-on-surface-variant uppercase font-bold">Logistics</span>
</div>
</div>
<div className="w-full space-y-3">
<div className="flex justify-between items-center">
<div className="flex items-center gap-2">
<div className="w-3 h-3 bg-primary rounded-full"></div>
<span className="text-body-md">Operations</span>
</div>
<span className="font-bold">35%</span>
</div>
<div className="flex justify-between items-center">
<div className="flex items-center gap-2">
<div className="w-3 h-3 bg-primary-container rounded-full"></div>
<span className="text-body-md">IT &amp; Software</span>
</div>
<span className="font-bold">18%</span>
</div>
<div className="flex justify-between items-center">
<div className="flex items-center gap-2">
<div className="w-3 h-3 bg-secondary-container rounded-full"></div>
<span className="text-body-md">Marketing</span>
</div>
<span className="font-bold">5%</span>
</div>
</div>
</div>
</div>
</div>
{/* Table Section */}
<div className="scandinavian-card overflow-hidden mb-8">
<div className="p-6 border-b border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-4">
<h3 className="font-title-lg text-title-lg">Recent Invoices</h3>
<div className="flex flex-wrap gap-2">
<button className="px-3 py-1 bg-surface-container text-on-surface font-label-md rounded-full border border-outline-variant">All</button>
<button className="px-3 py-1 bg-surface-container-low text-on-surface-variant font-label-md rounded-full border border-transparent hover:bg-surface-container">Pending</button>
<button className="px-3 py-1 bg-surface-container-low text-on-surface-variant font-label-md rounded-full border border-transparent hover:bg-surface-container">Approved</button>
<button className="px-3 py-1 bg-surface-container-low text-on-surface-variant font-label-md rounded-full border border-transparent hover:bg-surface-container">Overdue</button>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left">
<thead className="bg-surface-container-low">
<tr>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Vendor</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Amount</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Due Date</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Priority</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant">
<tr className="table-row-hover transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-surface-container-low border border-outline-variant overflow-hidden flex items-center justify-center">
<img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsV0OHy6xXkQd6zFifH7kySbcCjMOPtMrAdWgbxPahOnVXjpeHkfbzi5tmrA6Adrtx4mEmDmNbOP4Yato0bq9fOZBVPQfcADGOsCHnA-ASvR1IYEe3LpmMgo7kJRXgnmxyoNgdX74ZLEJQCnrc9n5Kx3vyyj0pegWka7Jbi9VJR2RkESQ9Lbs9dV2512a_we-s7v4lb47ZBSRyDQqlc9dBr903VgcrLkPHMZ2Uoo9ZjxOEO053IQgsUqrjCAPQfYE8jAKZnjxGWJk"/>
</div>
<div className="flex flex-col">
<span className="font-body-md font-bold">Maersk Global</span>
<span className="font-caption text-on-surface-variant">INV-2024-001</span>
</div>
</div>
</td>
<td className="px-6 py-4 font-bold">$24,500.00</td>
<td className="px-6 py-4 text-on-surface-variant">May 24, 2024</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-md bg-primary-container/20 text-primary">
<span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                                Pending
                            </span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2 py-0.5 rounded font-label-md bg-tertiary-container/20 text-tertiary">High</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-1.5 hover:bg-primary/10 rounded-full text-primary"><span className="material-symbols-outlined text-[20px]">check</span></button>
<button className="p-1.5 hover:bg-error/10 rounded-full text-error"><span className="material-symbols-outlined text-[20px]">flag</span></button>
</div>
</td>
</tr>
<tr className="table-row-hover transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-surface-container-low border border-outline-variant overflow-hidden flex items-center justify-center">
<img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC75uAsz0bsyJqsFfIVt4QO-ciRyFnwed44IcyFR4pLmwMz5TLlqsPE1JvJMvKAS9mC5C3_eI58UkKjs0dKAMGXZiUReux-tHyBpYh20HXfDpg8Sz0xGPEMB5pzE2NLsrc08JdEpjFTz0G669IUi4soHTuOdwJKT9IIDZByGuOUxDO2No2uX-F_K5UtjrWC3wToixwFcQ1YnDxhhy8uCj3ct5xTm90s5REiBS_FqgOSRnFZfnjPAZj6ibLMRkPW6D2uXEsmvDZsQEM"/>
</div>
<div className="flex flex-col">
<span className="font-body-md font-bold">CloudScale IT</span>
<span className="font-caption text-on-surface-variant">INV-2024-002</span>
</div>
</div>
</td>
<td className="px-6 py-4 font-bold">$8,120.45</td>
<td className="px-6 py-4 text-error font-bold">May 12, 2024</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-md bg-error-container/20 text-error">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                                Overdue
                            </span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2 py-0.5 rounded font-label-md bg-error/10 text-error">Critical</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-1.5 hover:bg-primary/10 rounded-full text-primary"><span className="material-symbols-outlined text-[20px]">check</span></button>
<button className="p-1.5 hover:bg-error/10 rounded-full text-error"><span className="material-symbols-outlined text-[20px]">flag</span></button>
</div>
</td>
</tr>
<tr className="table-row-hover transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-surface-container-low border border-outline-variant overflow-hidden flex items-center justify-center">
<img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLk215CL-1zjcMQh63vn2IsGBFxvd28S5wuI4paBIJyXly3bmrBzrL7uawW1I5Jic0TgNLZMLJc8qOEcdTMrAZyExgHV0WK_1RCTNKNg4U6QVzH7IPhqduIM0neQMN8Fedvvt951d9_wr2b6uByYdHR_fmT6vgcMjBNdfufqmBT7JbVeOZFAfHKX8_TEyJeOmtHDRYSRKmz6uq6oyJITw3xNNTIcjwOB1hPudpd-3xLbJzIqkY_mrVYkY9mhZzwtwWu5xCgKTIcpg"/>
</div>
<div className="flex flex-col">
<span className="font-body-md font-bold">Legal Partners Ltd.</span>
<span className="font-caption text-on-surface-variant">INV-2024-008</span>
</div>
</div>
</td>
<td className="px-6 py-4 font-bold">$12,400.00</td>
<td className="px-6 py-4 text-on-surface-variant">May 28, 2024</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-md bg-secondary-container/30 text-on-secondary-container">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                                Approved
                            </span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2 py-0.5 rounded font-label-md bg-surface-container text-on-surface-variant">Medium</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-1.5 opacity-20 cursor-not-allowed text-primary"><span className="material-symbols-outlined text-[20px]">check</span></button>
<button className="p-1.5 hover:bg-error/10 rounded-full text-error"><span className="material-symbols-outlined text-[20px]">flag</span></button>
</div>
</td>
</tr>
<tr className="table-row-hover transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-surface-container-low border border-outline-variant overflow-hidden flex items-center justify-center">
<img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwJipuwcygW5RFwlUk06vo8On1qXHuRwxvKXKBrWHIMdateY_zNPJ-hi2oMXOvy7LdJrSR6kCiCBsYMEviwrSe11A8WXv27lVVCo4fYhlPyILE15NC4EyQw_Sryok21jeRWQ5wHvnEoMHrAm-1ig19Z7J_HroLnq682VWBXlG6hZy3CXsco5IcbMsP4YcgQHM4hPzlYHDmv-Dod85wU3FvrFh9sWeSulfqo-gUlYKEGae6ugsC6SJYPaOuanw3Ku-sgm5odFSzfW0"/>
</div>
<div className="flex flex-col">
<span className="font-body-md font-bold">Office Supply Co.</span>
<span className="font-caption text-on-surface-variant">INV-2024-003</span>
</div>
</div>
</td>
<td className="px-6 py-4 font-bold">$1,250.00</td>
<td className="px-6 py-4 text-on-surface-variant">May 15, 2024</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-md bg-surface-container-highest/50 text-on-surface-variant">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                                Paid
                            </span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2 py-0.5 rounded font-label-md bg-surface-container text-on-surface-variant">Low</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
<button className="p-1.5 opacity-10 cursor-not-allowed"><span className="material-symbols-outlined text-[20px]">check</span></button>
<button className="p-1.5 hover:bg-error/10 rounded-full text-error"><span className="material-symbols-outlined text-[20px]">flag</span></button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div className="p-4 border-t border-outline-variant flex items-center justify-between bg-surface-container-lowest">
<span className="font-caption text-caption text-on-surface-variant">Showing 4 of 48 invoices</span>
<div className="flex gap-2">
<button className="px-4 py-1.5 border border-outline-variant rounded font-label-md hover:bg-surface-container-low transition-colors">Previous</button>
<button className="px-4 py-1.5 bg-primary text-on-primary rounded font-label-md hover:opacity-90 transition-opacity">Next</button>
</div>
</div>
</div>
{/* Footer Meta */}
<div className="flex justify-between items-center py-8 border-t border-outline-variant text-on-surface-variant/60">
<span className="font-caption text-caption">System Status: All systems operational</span>
<span className="font-caption text-caption">© 2024 AI Procurement Copilot • V2.4.1</span>
</div>
</main>
{/* AI Assistant FAB */}
<div className="fixed bottom-8 right-8 z-50">
<button className="w-14 h-14 bg-[#0b1c30] dark:bg-[#071424] text-primary-fixed shadow-2xl rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300" id="ai-fab">
<span className="material-symbols-outlined text-[28px]" >smart_toy</span>
</button>
</div>


    </>
  );
}
