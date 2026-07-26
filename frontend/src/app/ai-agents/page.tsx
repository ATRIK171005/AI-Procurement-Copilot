import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import DeployAgentButton from '@/components/DeployAgentButton';
import AdminActionButton from '@/components/AdminActionButton';

export default function AiAgents() {
  return (
    <>
      
{/* Persistent Sidebar */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto">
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
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/analytics">
<span className="material-symbols-outlined mr-3" data-icon="insert_chart">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200" href="/reports">
<span className="material-symbols-outlined mr-3" data-icon="assessment">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
{/* Active Tab: AI Agents */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/ai-agents">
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
{/* Header */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all" placeholder="Search agents or tasks..." type="text"/>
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
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/* Main Content */}
<main className="ml-[280px] pt-[64px] h-screen overflow-y-auto bg-background">
<div className="max-w-[1600px] mx-auto p-margin">
{/* Page Header */}
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Agent Center</h2>
<p className="text-body-lg text-on-surface-variant max-w-2xl">Manage and monitor your specialized procurement AI agents. Monitor performance, review logs, and optimize model configurations across your supply chain operations.</p>
</div>
<div className="flex gap-3">
<AdminActionButton label="Refresh Stats" icon="refresh" successMessage="Agent performance metrics updated from latest cluster logs." styleClass="px-4 py-2 border border-outline-variant text-primary font-label-md rounded-lg hover:bg-surface-container transition-all" />
<DeployAgentButton />
</div>
</div>
{/* Agent Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
{/* RAG Agent */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 agent-card-hover flex flex-col">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-primary-container/20 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[28px]" data-icon="description">description</span>
</div>
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">RAG Agent</h4>
<p className="text-caption text-on-surface-variant uppercase font-semibold">Contract retrieval</p>
</div>
</div>
<div className="flex items-center gap-2 px-2 py-1 bg-green-100 text-green-800 rounded-full text-[10px] font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 bg-green-500 rounded-full status-pulse"></span>
                        Online
                    </div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Latency (Avg)</p>
<p className="text-title-lg font-bold text-primary">1.2s</p>
</div>
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Success Rate</p>
<p className="text-title-lg font-bold text-primary">99.4%</p>
</div>
</div>
<div className="space-y-3 mb-6 flex-1">
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Model</span>
<span className="font-medium">GPT-4o (rag-v2)</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Tokens (MTD)</span>
<span className="font-medium">12.4M</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-on-surface-variant">Last Activity</span>
<span className="text-caption font-medium italic text-on-surface">2 mins ago</span>
</div>
</div>
<div className="flex gap-2 pt-4 border-t border-outline-variant/30">
<AdminActionButton label="Test Agent" icon="bug_report" successMessage="Agent diagnostic test completed successfully. No errors detected." styleClass="flex-1 py-2 text-label-md font-bold text-primary bg-surface-container rounded-lg hover:bg-primary/10 transition-colors justify-center" />
<AdminActionButton label="Configure" icon="settings" successMessage="Configuration panel locked for this agent." styleClass="flex-1 py-2 text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors justify-center" />
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* SQL Agent */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 agent-card-hover flex flex-col">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-tertiary-container/20 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined text-tertiary text-[28px]" data-icon="database">database</span>
</div>
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">SQL Agent</h4>
<p className="text-caption text-on-surface-variant uppercase font-semibold">Spend analysis</p>
</div>
</div>
<div className="flex items-center gap-2 px-2 py-1 bg-green-100 text-green-800 rounded-full text-[10px] font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 bg-green-500 rounded-full status-pulse"></span>
                        Online
                    </div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Latency (Avg)</p>
<p className="text-title-lg font-bold text-tertiary">3.8s</p>
</div>
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Success Rate</p>
<p className="text-title-lg font-bold text-tertiary">97.1%</p>
</div>
</div>
<div className="space-y-3 mb-6 flex-1">
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Model</span>
<span className="font-medium">GPT-4o (sql-expert)</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Tokens (MTD)</span>
<span className="font-medium">4.2M</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-on-surface-variant">Last Activity</span>
<span className="text-caption font-medium italic text-on-surface">15 mins ago</span>
</div>
</div>
<div className="flex gap-2 pt-4 border-t border-outline-variant/30">
<AdminActionButton label="Test Agent" icon="bug_report" successMessage="Agent diagnostic test completed successfully. No errors detected." styleClass="flex-1 py-2 text-label-md font-bold text-tertiary bg-tertiary-container/10 rounded-lg hover:bg-tertiary/10 transition-colors justify-center" />
<AdminActionButton label="Configure" icon="settings" successMessage="Configuration panel locked for this agent." styleClass="flex-1 py-2 text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors justify-center" />
<button className="p-2 text-on-surface-variant hover:text-tertiary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Contract Analysis Agent */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 agent-card-hover flex flex-col">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-secondary-container/20 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined text-secondary text-[28px]" data-icon="search_insights">search_insights</span>
</div>
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">Contract Analysis</h4>
<p className="text-caption text-on-surface-variant uppercase font-semibold">Clause extraction</p>
</div>
</div>
<div className="flex items-center gap-2 px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-[10px] font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                        Idle
                    </div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Latency (Avg)</p>
<p className="text-title-lg font-bold text-secondary">8.4s</p>
</div>
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Success Rate</p>
<p className="text-title-lg font-bold text-secondary">92.5%</p>
</div>
</div>
<div className="space-y-3 mb-6 flex-1">
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Model</span>
<span className="font-medium">GPT-4o (legal-v1)</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Tokens (MTD)</span>
<span className="font-medium">28.9M</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-on-surface-variant">Last Activity</span>
<span className="text-caption font-medium italic text-on-surface">2 hours ago</span>
</div>
</div>
<div className="flex gap-2 pt-4 border-t border-outline-variant/30">
<AdminActionButton label="Test Agent" icon="bug_report" successMessage="Agent diagnostic test completed successfully. No errors detected." styleClass="flex-1 py-2 text-label-md font-bold text-secondary bg-secondary-container/10 rounded-lg hover:bg-secondary/10 transition-colors justify-center" />
<AdminActionButton label="Configure" icon="settings" successMessage="Configuration panel locked for this agent." styleClass="flex-1 py-2 text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors justify-center" />
<button className="p-2 text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Vendor Intelligence Agent */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 agent-card-hover flex flex-col">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-primary-container/20 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[28px]" data-icon="security">security</span>
</div>
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">Vendor Intelligence</h4>
<p className="text-caption text-on-surface-variant uppercase font-semibold">Risk &amp; news monitoring</p>
</div>
</div>
<div className="flex items-center gap-2 px-2 py-1 bg-green-100 text-green-800 rounded-full text-[10px] font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 bg-green-500 rounded-full status-pulse"></span>
                        Online
                    </div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Latency (Avg)</p>
<p className="text-title-lg font-bold text-primary">0.9s</p>
</div>
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Success Rate</p>
<p className="text-title-lg font-bold text-primary">99.8%</p>
</div>
</div>
<div className="space-y-3 mb-6 flex-1">
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Model</span>
<span className="font-medium">GPT-4o (percept)</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Tokens (MTD)</span>
<span className="font-medium">1.8M</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-on-surface-variant">Last Activity</span>
<span className="text-caption font-medium italic text-on-surface">Just now</span>
</div>
</div>
<div className="flex gap-2 pt-4 border-t border-outline-variant/30">
<AdminActionButton label="Test Agent" icon="bug_report" successMessage="Agent diagnostic test completed successfully. No errors detected." styleClass="flex-1 py-2 text-label-md font-bold text-primary bg-surface-container rounded-lg hover:bg-primary/10 transition-colors justify-center" />
<AdminActionButton label="Configure" icon="settings" successMessage="Configuration panel locked for this agent." styleClass="flex-1 py-2 text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors justify-center" />
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Report Generator Agent */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 agent-card-hover flex flex-col">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-tertiary-container/20 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined text-tertiary text-[28px]" data-icon="picture_as_pdf">picture_as_pdf</span>
</div>
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">Report Generator</h4>
<p className="text-caption text-on-surface-variant uppercase font-semibold">Automated PDF summaries</p>
</div>
</div>
<div className="flex items-center gap-2 px-2 py-1 bg-red-100 text-red-800 rounded-full text-[10px] font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                        Error
                    </div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Latency (Avg)</p>
<p className="text-title-lg font-bold text-tertiary">14.2s</p>
</div>
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Success Rate</p>
<p className="text-title-lg font-bold text-error">64.2%</p>
</div>
</div>
<div className="space-y-3 mb-6 flex-1">
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Model</span>
<span className="font-medium">GPT-4o (writer)</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Tokens (MTD)</span>
<span className="font-medium">5.5M</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-on-surface-variant">Last Activity</span>
<span className="text-caption font-medium italic text-on-surface">4 hours ago</span>
</div>
</div>
<div className="flex gap-2 pt-4 border-t border-outline-variant/30">
<AdminActionButton label="Troubleshoot" icon="build" successMessage="Troubleshooting diagnostics started..." styleClass="flex-1 py-2 text-label-md font-bold text-tertiary bg-tertiary-container/10 rounded-lg hover:bg-tertiary/10 transition-colors justify-center" />
<AdminActionButton label="Configure" icon="settings" successMessage="Configuration panel locked for this agent." styleClass="flex-1 py-2 text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors justify-center" />
<button className="p-2 text-on-surface-variant hover:text-tertiary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Document Search Agent */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 agent-card-hover flex flex-col">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-secondary-container/20 rounded-lg flex items-center justify-center">
<span className="material-symbols-outlined text-secondary text-[28px]" data-icon="menu_book">menu_book</span>
</div>
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">Document Search</h4>
<p className="text-caption text-on-surface-variant uppercase font-semibold">Knowledge base query</p>
</div>
</div>
<div className="flex items-center gap-2 px-2 py-1 bg-green-100 text-green-800 rounded-full text-[10px] font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 bg-green-500 rounded-full status-pulse"></span>
                        Online
                    </div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Latency (Avg)</p>
<p className="text-title-lg font-bold text-secondary">0.6s</p>
</div>
<div className="bg-surface-container-low p-3 rounded-lg">
<p className="text-caption text-on-surface-variant mb-1 uppercase">Success Rate</p>
<p className="text-title-lg font-bold text-secondary">100%</p>
</div>
</div>
<div className="space-y-3 mb-6 flex-1">
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Model</span>
<span className="font-medium">GPT-4o (fast-kb)</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant/10 pb-1">
<span className="text-on-surface-variant">Tokens (MTD)</span>
<span className="font-medium">8.1M</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-on-surface-variant">Last Activity</span>
<span className="text-caption font-medium italic text-on-surface">10 mins ago</span>
</div>
</div>
<div className="flex gap-2 pt-4 border-t border-outline-variant/30">
<AdminActionButton label="Test Agent" icon="bug_report" successMessage="Agent diagnostic test completed successfully. No errors detected." styleClass="flex-1 py-2 text-label-md font-bold text-secondary bg-secondary-container/10 rounded-lg hover:bg-secondary/10 transition-colors justify-center" />
<AdminActionButton label="Configure" icon="settings" successMessage="Configuration panel locked for this agent." styleClass="flex-1 py-2 text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors justify-center" />
<button className="p-2 text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
</div>
{/* Global Activity Log */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden mb-8">
<div className="p-6 border-b border-outline-variant flex justify-between items-center">
<h3 className="font-title-lg text-title-lg flex items-center gap-2">
<span className="material-symbols-outlined" data-icon="history">history</span>
                    Global Activity Log
                </h3>
<AdminActionButton label="Download CSV" icon="download" successMessage="Activity logs exported to CSV successfully!" styleClass="text-primary font-label-md hover:underline bg-transparent" />
</div>
<div className="overflow-x-auto">
<table className="w-full text-left">
<thead className="bg-surface-container-low">
<tr>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Timestamp</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Agent</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Operation</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
<th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider text-right">Tokens</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/30 text-body-md">
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="px-6 py-4 text-on-surface-variant">2023-11-24 14:02:11</td>
<td className="px-6 py-4 font-medium">RAG Agent</td>
<td className="px-6 py-4">Context Retrieval: "Master Service Agreement v4"</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-caption font-bold uppercase">Success</span>
</td>
<td className="px-6 py-4 text-right">2,411</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="px-6 py-4 text-on-surface-variant">2023-11-24 13:58:45</td>
<td className="px-6 py-4 font-medium">SQL Agent</td>
<td className="px-6 py-4">Query execution: Aggregation of Q3 Logistics spend</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-caption font-bold uppercase">Success</span>
</td>
<td className="px-6 py-4 text-right">452</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="px-6 py-4 text-on-surface-variant">2023-11-24 13:45:02</td>
<td className="px-6 py-4 font-medium">Report Gen</td>
<td className="px-6 py-4">PDF Synthesis: Monthly Compliance Audit</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-caption font-bold uppercase">Failed</span>
</td>
<td className="px-6 py-4 text-right">0</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="px-6 py-4 text-on-surface-variant">2023-11-24 13:30:19</td>
<td className="px-6 py-4 font-medium">Vendor Intel</td>
<td className="px-6 py-4">News crawl: "Carrier pricing fluctuations"</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-caption font-bold uppercase">Success</span>
</td>
<td className="px-6 py-4 text-right">1,280</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</main>


    </>
  );
}
