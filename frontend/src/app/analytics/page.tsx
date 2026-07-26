import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Analytics({
  searchParams,
}: {
  searchParams: { timeframe?: string };
}) {
  const timeframe = searchParams?.timeframe || '12m';
  
  // Dummy modifiers to show that the numbers actually change when you click the tabs
  const mult = timeframe === '30d' ? 0.1 : timeframe === '6m' ? 0.5 : 1;
  return (
    <>
      
{/* Standardized Sidebar (COMPONENTS_15) */}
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
{/* Analytics Active */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/analytics">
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
{/* Standardized Header (from SCREEN_6 Pattern) */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all" placeholder="Search procurement data, vendors, or AI insights..." type="text"/>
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
<img alt="User Profile" className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/* Main Content */}
<main className="ml-[280px] pt-[64px] min-h-screen p-margin max-w-[1600px] mx-auto">
{/* Welcome & Time Filter */}
<section className="flex justify-between items-end mb-8">
<div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">Executive Overview</h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Real-time procurement performance across 14 global regions.</p>
</div>
<div className="flex gap-2 p-1 bg-surface-container-low rounded-lg border border-outline-variant">
<Link href="?timeframe=12m" className={`px-4 py-1.5 rounded-md font-label-md text-label-md transition-colors ${timeframe === '12m' ? 'bg-white shadow-sm text-primary font-bold dark:bg-surface-container-high' : 'text-on-surface-variant hover:text-on-surface'}`}>12 Months</Link>
<Link href="?timeframe=6m" className={`px-4 py-1.5 rounded-md font-label-md text-label-md transition-colors ${timeframe === '6m' ? 'bg-white shadow-sm text-primary font-bold dark:bg-surface-container-high' : 'text-on-surface-variant hover:text-on-surface'}`}>6 Months</Link>
<Link href="?timeframe=30d" className={`px-4 py-1.5 rounded-md font-label-md text-label-md transition-colors ${timeframe === '30d' ? 'bg-white shadow-sm text-primary font-bold dark:bg-surface-container-high' : 'text-on-surface-variant hover:text-on-surface'}`}>30 Days</Link>
</div>
</section>
{/* KPI Cards Grid */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-lg transition-shadow group">
<div className="flex justify-between items-start mb-4">
<div className="p-2 rounded-lg bg-primary-container/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
</div>
<span className="font-label-md text-label-md text-success flex items-center gap-1 text-[#00875A]">
<span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span> 12.4%
                </span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Managed Spend</p>
<h4 className="font-headline-md text-headline-md text-on-surface mt-1">${(42.8 * mult).toFixed(1)}M</h4>
</div>
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-lg transition-shadow group">
<div className="flex justify-between items-start mb-4">
<div className="p-2 rounded-lg bg-tertiary-container/10 text-tertiary group-hover:bg-tertiary group-hover:text-white transition-colors">
<span className="material-symbols-outlined" data-icon="schedule">schedule</span>
</div>
<span className="font-label-md text-label-md text-success flex items-center gap-1 text-[#00875A]">
<span className="material-symbols-outlined text-sm" data-icon="trending_down">trending_down</span> 4.2d
                </span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Avg. Cycle Time</p>
<h4 className="font-headline-md text-headline-md text-on-surface mt-1">{Math.max(2, (18.5 * mult)).toFixed(1)} Days</h4>
</div>
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-lg transition-shadow group">
<div className="flex justify-between items-start mb-4">
<div className="p-2 rounded-lg bg-secondary-container/20 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
<span className="material-symbols-outlined" data-icon="savings">savings</span>
</div>
<span className="font-label-md text-label-md text-success flex items-center gap-1 text-[#00875A]">
<span className="material-symbols-outlined text-sm" data-icon="check_circle">check_circle</span> On Track
                </span>
</div>
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Identified Savings</p>
<h4 className="font-headline-md text-headline-md text-on-surface mt-1">${(3.12 * mult).toFixed(2)}M</h4>
</div>
<div className="bg-primary border border-primary rounded-xl p-6 shadow-xl relative overflow-hidden group">
<div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
<div className="relative z-10">
<div className="flex justify-between items-start mb-4 text-white">
<div className="p-2 rounded-lg bg-white/20">
<span className="material-symbols-outlined" data-icon="auto_awesome" >auto_awesome</span>
</div>
<span className="font-label-md text-label-md flex items-center gap-1">Live</span>
</div>
<p className="font-label-md text-label-md text-white/80 uppercase tracking-wider">AI Adoption Rate</p>
<h4 className="font-headline-md text-headline-md text-white mt-1">{Math.min(99.9, (68.2 / (mult || 1))).toFixed(1)}%</h4>
</div>
</div>
</div>
{/* Main Analytics Bento Grid */}
<div className="bento-grid">
{/* Spend Trends (Line Chart) */}
<div className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
<div className="flex justify-between items-center mb-8">
<div>
<h5 className="font-title-lg text-title-lg text-on-surface">Spend Analytics Trend</h5>
<p className="font-caption text-caption text-on-surface-variant">Comparative analysis of forecasted vs. actual spend</p>
</div>
<div className="flex items-center gap-4">
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded-full bg-primary"></span>
<span className="font-label-md text-label-md">Actual</span>
</div>
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded-full bg-outline-variant"></span>
<span className="font-label-md text-label-md">Forecast</span>
</div>
</div>
</div>
<div className="h-[300px] flex items-end justify-between gap-4">
<svg className="w-full h-full overflow-visible" viewbox="0 0 800 200">
<defs>
<lineargradient id="line-grad" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stop-color="var(--primary)" stop-opacity="0.2"></stop>
<stop offset="100%" stop-color="var(--primary)" stop-opacity="0"></stop>
</lineargradient>
</defs>
<line stroke="#E2E8F0" stroke-dasharray="4 4" x1="0" x2="800" y1="0" y2="0"></line>
<line stroke="#E2E8F0" stroke-dasharray="4 4" x1="0" x2="800" y1="50" y2="50"></line>
<line stroke="#E2E8F0" stroke-dasharray="4 4" x1="0" x2="800" y1="100" y2="100"></line>
<line stroke="#E2E8F0" stroke-dasharray="4 4" x1="0" x2="800" y1="150" y2="150"></line>
<path d="M0,150 L100,120 L200,140 L300,80 L400,90 L500,40 L600,60 L700,30 L800,10" fill="none" stroke="#006781" stroke-linecap="round" stroke-width="4"></path>
<path d="M0,150 L100,120 L200,140 L300,80 L400,90 L500,40 L600,60 L700,30 L800,10 L800,200 L0,200 Z" fill="url(#line-grad)"></path>
<path d="M0,160 L100,140 L200,150 L300,110 L400,100 L500,80 L600,70 L700,60 L800,50" fill="none" stroke="#bdc8ce" stroke-dasharray="8 4" stroke-linecap="round" stroke-width="2"></path>
</svg>
</div>
<div className="flex justify-between mt-4 px-2">
<span className="font-caption text-caption text-on-surface-variant">Jan</span>
<span className="font-caption text-caption text-on-surface-variant">Mar</span>
<span className="font-caption text-caption text-on-surface-variant">May</span>
<span className="font-caption text-caption text-on-surface-variant">Jul</span>
<span className="font-caption text-caption text-on-surface-variant">Sep</span>
<span className="font-caption text-caption text-on-surface-variant">Nov</span>
</div>
</div>
{/* AI Automation Rate (Gauge) */}
<div className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
<div className="absolute top-6 left-6 text-left w-full">
<h5 className="font-title-lg text-title-lg text-on-surface">Automation Velocity</h5>
<p className="font-caption text-caption text-on-surface-variant">AI-led workflow execution</p>
</div>
<div className="relative w-48 h-48 mt-12">
<svg className="w-full h-full -rotate-90" viewbox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="45" stroke="#E2E8F0" stroke-width="8"></circle>
<circle className="gauge-ring" cx="50" cy="50" fill="none" r="45" stroke="#006781" stroke-dasharray="283" stroke-dashoffset="70" stroke-linecap="round" stroke-width="8"></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="font-display-lg text-display-lg text-primary">75%</span>
<span className="font-label-md text-label-md text-on-surface-variant">+15% vs LY</span>
</div>
</div>
<div className="w-full mt-8 grid grid-cols-2 gap-4">
<div className="p-3 bg-surface-container-low rounded-lg text-center">
<p className="font-caption text-caption text-on-surface-variant">Automated Tasks</p>
<p className="font-label-md text-label-md font-bold">12,402</p>
</div>
<div className="p-3 bg-surface-container-low rounded-lg text-center">
<p className="font-caption text-caption text-on-surface-variant">Manual Interventions</p>
<p className="font-label-md text-label-md font-bold">3,120</p>
</div>
</div>
</div>
{/* Vendor Performance (Grouped Bar) */}
<div className="col-span-12 lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
<h5 className="font-title-lg text-title-lg text-on-surface mb-6">Top Vendor Performance</h5>
<div className="space-y-6">
<div className="space-y-2">
<div className="flex justify-between font-label-md text-label-md">
<span>Global Logistics Corp</span>
<span className="font-bold">94%</span>
</div>
<div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full" ></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between font-label-md text-label-md">
<span>NextGen Electronics</span>
<span className="font-bold">88%</span>
</div>
<div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full" ></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between font-label-md text-label-md">
<span>Vertex Solutions Ltd</span>
<span className="font-bold">82%</span>
</div>
<div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full" ></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between font-label-md text-label-md">
<span>Prime Energy Partners</span>
<span className="font-bold">76%</span>
</div>
<div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full" ></div>
</div>
</div>
</div>
<button className="w-full mt-8 py-2 text-center font-label-md text-label-md text-primary font-bold border border-primary/20 rounded-lg hover:bg-primary-container/10 transition-colors">
                View Full Scorecard
            </button>
</div>
{/* Risk Distribution */}
<div className="col-span-12 lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
<div className="flex justify-between items-center mb-6">
<h5 className="font-title-lg text-title-lg text-on-surface">Regional Risk Profile</h5>
<div className="flex gap-2">
<span className="px-2 py-1 rounded bg-error/10 text-error font-caption text-caption font-bold">3 High Risk</span>
<span className="px-2 py-1 rounded bg-surface-container-low text-on-surface-variant font-caption text-caption font-bold">12 Low Risk</span>
</div>
</div>
<div className="grid grid-cols-6 grid-rows-2 gap-3 h-[280px]">
<div className="col-span-3 row-span-2 bg-on-surface-variant/10 rounded-lg p-4 flex flex-col justify-between hover:bg-on-surface-variant/20 transition-colors cursor-pointer border border-transparent hover:border-outline-variant">
<p className="font-label-md text-label-md font-bold">EMEA Central</p>
<p className="font-headline-md text-headline-md">$14.2M</p>
<span className="font-caption text-caption text-[#00875A] font-bold">Low Volatility</span>
</div>
<div className="col-span-3 row-span-1 bg-primary/10 rounded-lg p-4 flex flex-col justify-between hover:bg-primary/20 transition-colors cursor-pointer border border-transparent hover:border-outline-variant">
<div className="flex justify-between items-start">
<p className="font-label-md text-label-md font-bold">North America</p>
<span className="material-symbols-outlined text-sm text-primary" data-icon="warning">warning</span>
</div>
<p className="font-title-lg text-title-lg">$9.8M</p>
</div>
<div className="col-span-2 row-span-1 bg-error/10 rounded-lg p-4 flex flex-col justify-between hover:bg-error/20 transition-colors cursor-pointer border border-transparent hover:border-outline-variant">
<p className="font-label-md text-label-md font-bold text-error">APAC North</p>
<p className="font-title-lg text-title-lg text-error">$4.2M</p>
</div>
<div className="col-span-1 row-span-1 bg-on-surface-variant/5 rounded-lg p-3 flex items-center justify-center hover:bg-on-surface-variant/10 transition-colors cursor-pointer border border-transparent hover:border-outline-variant">
<p className="font-caption text-caption text-center font-bold">LATAM</p>
</div>
</div>
<div className="mt-6 p-4 rounded-lg bg-surface-container-low flex items-center gap-4">
<span className="material-symbols-outlined text-primary" data-icon="auto_awesome">auto_awesome</span>
<p className="font-body-md text-body-md text-on-surface-variant">
<span className="font-bold text-on-surface">AI insight:</span> APAC North risk elevated due to regional port congestion. Recommend shifting 15% volume to APAC South.
                </p>
</div>
</div>
{/* Automation Rate Trend */}
<div className="col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
<div className="flex items-center justify-between mb-8">
<h5 className="font-title-lg text-title-lg text-on-surface">Operational Automation History</h5>
<div className="flex gap-4">
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-sm bg-primary/20"></div>
<span className="font-caption text-caption">Sourcing</span>
</div>
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-sm bg-primary/50"></div>
<span className="font-caption text-caption">PO Gen</span>
</div>
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-sm bg-primary"></div>
<span className="font-caption text-caption">Invoicing</span>
</div>
</div>
</div>
<div className="grid grid-cols-12 gap-2 h-16">
<div className="col-span-1 flex flex-col gap-1"><div className="h-[20%] bg-primary/20 rounded-t"></div><div className="h-[40%] bg-primary/50"></div><div className="h-[20%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[25%] bg-primary/20 rounded-t"></div><div className="h-[35%] bg-primary/50"></div><div className="h-[25%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[22%] bg-primary/20 rounded-t"></div><div className="h-[42%] bg-primary/50"></div><div className="h-[28%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[30%] bg-primary/20 rounded-t"></div><div className="h-[38%] bg-primary/50"></div><div className="h-[32%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[35%] bg-primary/20 rounded-t"></div><div className="h-[45%] bg-primary/50"></div><div className="h-[40%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[40%] bg-primary/20 rounded-t"></div><div className="h-[50%] bg-primary/50"></div><div className="h-[45%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[45%] bg-primary/20 rounded-t"></div><div className="h-[55%] bg-primary/50"></div><div className="h-[55%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[48%] bg-primary/20 rounded-t"></div><div className="h-[58%] bg-primary/50"></div><div className="h-[62%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[52%] bg-primary/20 rounded-t"></div><div className="h-[65%] bg-primary/50"></div><div className="h-[68%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[55%] bg-primary/20 rounded-t"></div><div className="h-[70%] bg-primary/50"></div><div className="h-[75%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[60%] bg-primary/20 rounded-t"></div><div className="h-[75%] bg-primary/50"></div><div className="h-[80%] bg-primary rounded-b"></div></div>
<div className="col-span-1 flex flex-col gap-1"><div className="h-[65%] bg-primary/20 rounded-t"></div><div className="h-[80%] bg-primary/50"></div><div className="h-[90%] bg-primary rounded-b"></div></div>
</div>
<div className="flex justify-between mt-4">
<span className="font-caption text-caption text-on-surface-variant">Yearly Growth: +42.4%</span>
<span className="font-caption text-caption text-primary font-bold">Projected Q4: 92%</span>
</div>
</div>
</div>
</main>
{/* Floating Action Button */}
<div className="fixed bottom-8 right-8 z-50">
<Link href="/ai-assistant" className="flex items-center gap-2 bg-primary text-white px-6 py-4 rounded-full shadow-2xl hover:bg-on-primary-fixed-variant transition-all hover:scale-105 active:scale-95 group">
<span className="material-symbols-outlined group-hover:rotate-12 transition-transform" data-icon="smart_toy">smart_toy</span>
<span className="font-title-lg text-title-lg">Ask AI Copilot</span>
</Link>
</div>


    </>
  );
}
