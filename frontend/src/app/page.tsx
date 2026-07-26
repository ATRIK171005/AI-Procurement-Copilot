"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Dashboard() {
  const [spendMult, setSpendMult] = useState(1);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSensors, setShowSensors] = useState(false);
  return (
    <>
      
{/*  Persistent Sidebar  */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
{/*  Active Sidebar Item: Dashboard  */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary-container bg-on-secondary-fixed-variant text-primary-fixed font-bold transition-all duration-200" href="/">
<span className="material-symbols-outlined mr-3" data-icon="dashboard">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-assistant">
<span className="material-symbols-outlined mr-3" data-icon="smart_toy">smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/vendors">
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
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/ai-agents">
<span className="material-symbols-outlined mr-3" data-icon="robot_2">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/knowledge-base">
<span className="material-symbols-outlined mr-3" data-icon="menu_book">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/reports">
<span className="material-symbols-outlined mr-3" data-icon="assessment">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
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
{/*  Top Navigation Bar  */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40 transition-colors duration-300">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all text-on-surface" placeholder="Search procurement data, vendors, or AI insights..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-4">
<div className="relative">
<button onClick={() => setShowSensors(!showSensors)} className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
<span className="material-symbols-outlined" data-icon="sensors">sensors</span>
</button>
{showSensors && (
  <div className="absolute right-0 mt-2 w-64 bg-surface border border-outline-variant rounded-xl shadow-xl z-50 p-4">
    <h4 className="text-label-md font-bold mb-2 text-on-surface">System Status</h4>
    <div className="text-body-md text-success flex items-center gap-2 text-[#00875A]">
      <span className="material-symbols-outlined text-sm">check_circle</span> All systems operational
    </div>
  </div>
)}
</div>
<div className="relative">
<button onClick={() => setShowNotifications(!showNotifications)} className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors relative">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
<span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
</button>
{showNotifications && (
  <div className="absolute right-0 mt-2 w-64 bg-surface border border-outline-variant rounded-xl shadow-xl z-50 p-4">
    <h4 className="text-label-md font-bold mb-2 text-on-surface">Recent Alerts</h4>
    <div className="space-y-2 text-body-sm text-on-surface-variant">
      <div className="p-2 bg-surface-container-low rounded border border-outline-variant">Contract X expiring in 12 days</div>
      <div className="p-2 bg-surface-container-low rounded border border-outline-variant">New vendor profile generated</div>
    </div>
  </div>
)}
</div>
{/*  Theme Toggle  */}
<ThemeToggle />
<div className="h-8 w-px bg-outline-variant mx-2"></div>
<div className="flex items-center gap-3 cursor-pointer hover:bg-surface-container-low p-1 rounded-lg transition-colors">
<div className="text-right hidden xl:block">
<p className="font-label-md text-label-md font-bold text-on-surface leading-none">Jameson Holt</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Chief Procurement Officer</p>
</div>
<img alt="User Profile" className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/*  Main Content  */}
<main className="ml-[280px] pt-[64px] min-h-screen p-gutter max-w-container_max mx-auto transition-colors duration-300">
{/*  Page Header  */}
<div className="flex justify-between items-start mb-8 pt-4">
<div>
<h2 className="font-title-lg text-title-lg text-on-surface">Executive Overview</h2>
<p className="text-body-md text-on-surface-variant">Real-time procurement intelligence for Q3 Operations</p>
</div>
<Link href="/reports" className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md hover:opacity-90 transition-opacity shadow-lg">
<span className="material-symbols-outlined text-[20px]" data-icon="auto_awesome">auto_awesome</span>
            Generate Quarterly Report
        </Link>
</div>
{/*  KPI Grid  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
<div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg hover:shadow-lg transition-all group">
<div className="p-2 bg-surface-container-low w-fit rounded-lg text-primary-container mb-4">
<span className="material-symbols-outlined" data-icon="group">group</span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase mb-1">Total Vendors</p>
<div className="flex items-baseline gap-2">
<h3 className="font-headline-md text-headline-md text-on-surface">1,248</h3>
<span className="text-caption text-primary-fixed-dim font-medium">+4 new</span>
</div>
</div>
<div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg hover:shadow-lg transition-all">
<div className="p-2 bg-surface-container-low w-fit rounded-lg text-primary-container mb-4">
<span className="material-symbols-outlined" data-icon="description">description</span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase mb-1">Active Contracts</p>
<div className="flex items-baseline gap-2">
<h3 className="font-headline-md text-headline-md text-on-surface">412</h3>
<span className="text-caption text-primary-fixed-dim font-medium">+12%</span>
</div>
</div>
<div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg hover:shadow-lg transition-all">
<div className="p-2 bg-surface-container-low w-fit rounded-lg text-primary-container mb-4">
<span className="material-symbols-outlined" data-icon="psychology">psychology</span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase mb-1">AI Queries Today</p>
<div className="flex items-baseline gap-2">
<h3 className="font-headline-md text-headline-md text-on-surface">85</h3>
<span className="text-caption text-on-surface-variant">Avg. 0.8s</span>
</div>
</div>
<div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg hover:shadow-lg transition-all">
<div className="p-2 bg-surface-container-low w-fit rounded-lg text-primary-container mb-4">
<span className="material-symbols-outlined" data-icon="timer">timer</span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase mb-1">Hours Saved</p>
<div className="flex items-baseline gap-2">
<h3 className="font-headline-md text-headline-md text-on-surface">120</h3>
<span className="text-caption text-primary-fixed-dim font-medium">This month</span>
</div>
</div>
</div>
{/*  Charts Section  */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
<div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-lg p-6">
<div className="flex justify-between items-center mb-6">
<h3 className="font-body-lg font-semibold text-on-surface">Procurement Spend Trend</h3>
<select onChange={(e) => setSpendMult(parseFloat(e.target.value))} className="bg-surface-container-low border-none rounded-lg text-label-md py-1 px-3 text-on-surface cursor-pointer focus:ring-2 focus:ring-primary">
<option value="1">Last 30 Days</option>
<option value="0.7">Last 6 Months</option>
<option value="0.4">All Time</option>
</select>
</div>
<div className="h-[300px] flex items-end justify-between gap-4 px-2">
{[65, 45, 85, 55, 95, 30, 20].map((val, i) => (
  <div key={i} className="w-full flex flex-col items-center group">
    <div className="w-full bg-secondary-container/40 rounded-t-sm chart-bar group-hover:bg-primary transition-all duration-500 ease-out" style={{ height: `${val * spendMult}%` }}></div>
    <span className="mt-2 text-caption text-on-surface-variant">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span>
  </div>
))}
</div>
</div>
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6">
<h3 className="font-body-lg font-semibold text-on-surface mb-6">Vendor Performance</h3>
<div className="flex flex-col items-center justify-center h-[300px]">
<div className="relative w-48 h-48">
<svg className="w-full h-full transform -rotate-90">
<circle cx="96" cy="96" fill="transparent" r="80" stroke="rgba(255,255,255,0.1)" strokeWidth="16" />
<circle className="donut-segment" cx="96" cy="96" fill="transparent" r="80" stroke="#42b0d5" strokeDasharray="350 502" strokeWidth="16" />
<circle className="donut-segment" cx="96" cy="96" fill="transparent" r="80" stroke="#44617d" strokeDasharray="100 502" strokeDashoffset="-350" strokeWidth="16" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="font-headline-md text-headline-md text-on-surface">92%</span>
<span className="text-caption text-on-surface-variant uppercase">SLA Comply</span>
</div>
</div>
<div className="mt-6 w-full space-y-2">
<div className="flex justify-between items-center">
<div className="flex items-center gap-2">
<span className="w-3 h-3 bg-primary-container rounded-full"></span>
<span className="text-body-md text-on-surface">On-Time Delivery</span>
</div>
<span className="font-bold text-on-surface">68%</span>
</div>
<div className="flex justify-between items-center">
<div className="flex items-center gap-2">
<span className="w-3 h-3 bg-secondary rounded-full"></span>
<span className="text-body-md text-on-surface">Compliance</span>
</div>
<span className="font-bold text-on-surface">24%</span>
</div>
</div>
</div>
</div>
</div>
{/*  Recent Activity Table  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden mb-8">
<div className="p-6 border-b border-outline-variant flex justify-between items-center">
<h3 className="font-body-lg font-semibold text-on-surface">Recent Activity</h3>
<button className="text-primary-fixed-dim font-label-md hover:underline">View All Logs</button>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left">
<thead className="bg-surface-container-low/50 border-b border-outline-variant">
<tr>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Activity Details</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Category</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Time</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant">
<tr className="hover:bg-surface-container-low/30 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="p-2 bg-surface-container-low rounded text-primary-container">
<span className="material-symbols-outlined text-[20px]" data-icon="description">description</span>
</div>
<div>
<p className="font-body-md font-semibold text-on-surface leading-tight">New contract uploaded: Global Freight Agreement v2.pdf</p>
<p className="text-caption text-on-surface-variant italic">Auto-indexed by AI Engine</p>
</div>
</div>
</td>
<td className="px-6 py-4 font-body-md text-on-surface-variant">Contracting</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-primary/20 text-primary-fixed-dim rounded-full text-[10px] font-bold uppercase">Processing</span>
</td>
<td className="px-6 py-4 text-body-md text-on-surface-variant">12 mins ago</td>
</tr>
<tr className="hover:bg-surface-container-low/30 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="p-2 bg-surface-container-low rounded text-error">
<span className="material-symbols-outlined text-[20px]" data-icon="warning">warning</span>
</div>
<div>
<p className="font-body-md font-semibold text-on-surface leading-tight">AI Risk Alert: Maersk Logistics Rate Anomaly</p>
<p className="text-caption text-error font-medium">15% spike detected in North Atlantic lanes</p>
</div>
</div>
</td>
<td className="px-6 py-4 font-body-md text-on-surface-variant">Risk Management</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-error/20 text-error-container rounded-full text-[10px] font-bold uppercase">Critical</span>
</td>
<td className="px-6 py-4 text-body-md text-on-surface-variant">1 hour ago</td>
</tr>
</tbody>
</table>
</div>
</div>
{/*  AI Assistant FAB  */}
<div className="fixed bottom-8 right-8 z-50">
<Link href="/ai-assistant" className="w-14 h-14 bg-primary text-on-primary shadow-2xl rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95" id="ai-fab">
<span className="material-symbols-outlined text-[28px]" style={{fontVariationSettings: '"FILL" 1'}}>smart_toy</span>
</Link>
<div className="hidden absolute bottom-20 right-0 w-80 bg-surface-container-lowest border border-outline-variant shadow-2xl rounded-xl overflow-hidden flex flex-col" id="ai-chat">
<div className="bg-[#0b1c30] dark:bg-[#071424] p-4 flex justify-between items-center border-b border-outline-variant">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-fixed text-sm">robot</span>
<span className="text-on-primary font-bold text-label-md">AI Copilot</span>
</div>
<button className="text-on-primary/60 hover:text-white" title="Close AI Chat">
<span className="material-symbols-outlined text-xs">close</span>
</button>
</div>
<div className="p-4 h-64 overflow-y-auto space-y-3 bg-[#0b1c30] dark:bg-[#071424]/5">
<div className="bg-surface-container-low p-3 rounded-lg rounded-tl-none text-body-md max-w-[90%] text-on-surface">
                    Hello Jameson. I've analyzed today's freight anomalies. Would you like a summary?
                </div>
</div>
<div className="p-3 border-t border-outline-variant bg-surface-container-lowest flex gap-2">
<input className="flex-1 bg-surface-container-low border-none rounded-lg text-body-md py-2 px-3 focus:ring-1 focus:ring-primary text-on-surface" placeholder="Ask anything..." type="text"/>
<button className="bg-primary text-on-primary w-10 h-10 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined">send</span>
</button>
</div>
</div>
</div>
</main>


    </>
  );
}
