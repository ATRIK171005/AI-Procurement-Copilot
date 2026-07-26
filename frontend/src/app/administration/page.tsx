import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import AdminActionButton from '@/components/AdminActionButton';
import TemperatureSlider from '@/components/TemperatureSlider';

export default function Administration({
  searchParams,
}: {
  searchParams: { tab?: string };
}) {
  const activeTab = searchParams?.tab || 'users';
  return (
    <>
      
{/* SideNavBar (Standardized) */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] dark:bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/">
<span className="material-symbols-outlined mr-3">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/ai-assistant">
<span className="material-symbols-outlined mr-3">smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/vendors">
<span className="material-symbols-outlined mr-3">storefront</span>
<span className="font-label-md text-label-md">Vendors</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/contracts">
<span className="material-symbols-outlined mr-3">description</span>
<span className="font-label-md text-label-md">Contracts</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/invoices">
<span className="material-symbols-outlined mr-3">receipt_long</span>
<span className="font-label-md text-label-md">Invoices</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/analytics">
<span className="material-symbols-outlined mr-3">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/reports">
<span className="material-symbols-outlined mr-3">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-xs font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/ai-agents">
<span className="material-symbols-outlined mr-3">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="/knowledge-base">
<span className="material-symbols-outlined mr-3">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/administration">
<span className="material-symbols-outlined mr-3">admin_panel_settings</span>
<span className="font-label-md text-label-md">Administration</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 group" href="#">
<span className="material-symbols-outlined mr-3">settings</span>
<span className="font-label-md text-label-md">Settings</span>
</a>
</nav>
<div className="mt-auto px-4 flex items-center gap-3 pt-4 border-t border-outline-variant/30">
<div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold">JD</div>
<div>
<p className="font-label-md text-label-md text-white">John Doe</p>
<p className="font-caption text-caption text-secondary-fixed-dim">Admin Access</p>
</div>
</div>
</aside>
{/* TopNavBar (Standardized) */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] flex justify-between items-center px-gutter z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
<div className="flex items-center w-1/2 gap-6">
<h2 className="font-title-lg text-title-lg font-bold text-on-surface whitespace-nowrap">Administration</h2>
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all" placeholder="Search settings, logs, or users..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-4">
<ThemeToggle />
<div className="h-8 w-px bg-outline-variant mx-2"></div>
<div className="flex items-center gap-3 cursor-pointer hover:bg-surface-container-low p-1 rounded-lg transition-colors">
<div className="text-right hidden xl:block">
<p className="font-label-md text-label-md font-bold text-on-surface leading-none">John Doe</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">System Administrator</p>
</div>
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" data-alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2MZXeakIH3lYJyRGn7h3W2bwEI7H2wDKDDO06KARK0ZRftJrMONRllCvZ59gy-Z5Xk15aIQKeL7xGSll4dwZYcuMEw6zGmIyUckBGPI6ZXnmjRFjaIUEdiadlGRsnQyHhOjwLKsSc6XHy_Hz-vk8XICGDEQdsoSMIJtWf5IZts9ZImNK9OyAfRn9jYDyabGStbS3ncwfJP4hqg-vTLlJlXXPMOLVVmPxOIs4RVpzOp6o23yBQ-bdQ0d7kvVetvIhQx3PpK9e7DFw"/>
</div>
</div>
</header>
{/* Main Content */}
<main className="ml-[280px] pt-[64px] min-h-screen bg-background">
<div className="max-w-[1600px] mx-auto p-gutter">
{/* Page Header (Standardized Layout) */}
<div className="flex justify-between items-end mb-8">
<div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">Platform Governance</h3>
<p className="font-body-lg text-body-lg text-on-surface-variant mt-1">Configure your enterprise AI procurement environment and manage system access.</p>
</div>
<div className="flex gap-3">
<AdminActionButton label="Export Data" icon="cloud_download" successMessage="System data export completed successfully!" styleClass="px-6 py-2.5 border border-outline text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container-low transition-colors" />
<AdminActionButton label="Save Changes" icon="save" successMessage="Administration settings saved securely to the database!" styleClass="px-6 py-2.5 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:opacity-90 shadow-sm transition-all" />
</div>
</div>
{/* Tab Navigation (Standardized Top Style) */}
<div className="border-b border-outline-variant mb-8">
<nav className="flex gap-8" id="settings-tabs">
<Link href="?tab=users" className={`tab-btn pb-4 font-label-md text-label-md flex items-center gap-2 transition-colors ${activeTab === 'users' ? 'border-b-2 border-primary text-primary font-bold' : 'border-b-2 border-transparent text-on-surface-variant hover:text-primary'}`}>
<span className="material-symbols-outlined text-[20px]">group</span> Users &amp; Roles
</Link>
<Link href="?tab=ai-config" className={`tab-btn pb-4 font-label-md text-label-md flex items-center gap-2 transition-colors ${activeTab === 'ai-config' ? 'border-b-2 border-primary text-primary font-bold' : 'border-b-2 border-transparent text-on-surface-variant hover:text-primary'}`}>
<span className="material-symbols-outlined text-[20px]">psychology</span> AI Configuration
</Link>
<Link href="?tab=vector" className={`tab-btn pb-4 font-label-md text-label-md flex items-center gap-2 transition-colors ${activeTab === 'vector' ? 'border-b-2 border-primary text-primary font-bold' : 'border-b-2 border-transparent text-on-surface-variant hover:text-primary'}`}>
<span className="material-symbols-outlined text-[20px]">database</span> Vector Database
</Link>
<Link href="?tab=integrations" className={`tab-btn pb-4 font-label-md text-label-md flex items-center gap-2 transition-colors ${activeTab === 'integrations' ? 'border-b-2 border-primary text-primary font-bold' : 'border-b-2 border-transparent text-on-surface-variant hover:text-primary'}`}>
<span className="material-symbols-outlined text-[20px]">hub</span> Integrations
</Link>
<Link href="?tab=audit" className={`tab-btn pb-4 font-label-md text-label-md flex items-center gap-2 transition-colors ${activeTab === 'audit' ? 'border-b-2 border-primary text-primary font-bold' : 'border-b-2 border-transparent text-on-surface-variant hover:text-primary'}`}>
<span className="material-symbols-outlined text-[20px]">history</span> Audit Logs
</Link>
<Link href="?tab=general" className={`tab-btn pb-4 font-label-md text-label-md flex items-center gap-2 transition-colors ${activeTab === 'general' ? 'border-b-2 border-primary text-primary font-bold' : 'border-b-2 border-transparent text-on-surface-variant hover:text-primary'}`}>
<span className="material-symbols-outlined text-[20px]">settings_accessibility</span> General
</Link>
</nav>
</div>
{/* Users & Roles Tab */}
<div className={`tab-content space-y-6 ${activeTab === 'users' ? 'block' : 'hidden'}`} id="users">
<div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
<div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
<h4 className="font-title-lg text-title-lg text-on-surface">Organization Members</h4>
<AdminActionButton label="Add User" icon="person_add" successMessage="New user invite sent successfully!" styleClass="px-4 py-2 bg-primary-container text-on-primary-container font-label-md text-label-md rounded-lg hover:opacity-90 transition-opacity" />
</div>
<table className="w-full text-left">
<thead className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
<tr>
<th className="px-6 py-4 font-semibold">User</th>
<th className="px-6 py-4 font-semibold">Role</th>
<th className="px-6 py-4 font-semibold">Status</th>
<th className="px-6 py-4 font-semibold">Last Active</th>
<th className="px-6 py-4 font-semibold text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant">
<tr className="hover:bg-surface-container-low/50 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">JD</div>
<div>
<p className="font-body-md text-body-md font-semibold text-on-surface">John Doe</p>
<p className="font-caption text-caption text-on-surface-variant">john.doe@enterprise.com</p>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-primary/10 text-primary rounded-md font-label-md text-label-md">Super Admin</span>
</td>
<td className="px-6 py-4">
<span className="flex items-center gap-1.5 font-label-md text-label-md text-primary">
<span className="w-2 h-2 bg-primary rounded-full"></span> Active
                                    </span>
</td>
<td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">2 mins ago</td>
<td className="px-6 py-4 text-right">
<button className="text-on-surface-variant hover:text-primary p-2 hover:bg-surface-container-high rounded-full transition-all"><span className="material-symbols-outlined">more_vert</span></button>
</td>
</tr>
<tr className="hover:bg-surface-container-low/50 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-bold">SM</div>
<div>
<p className="font-body-md text-body-md font-semibold text-on-surface">Sarah Meyer</p>
<p className="font-caption text-caption text-on-surface-variant">s.meyer@enterprise.com</p>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-secondary/10 text-secondary rounded-md font-label-md text-label-md">Procurement Manager</span>
</td>
<td className="px-6 py-4">
<span className="flex items-center gap-1.5 font-label-md text-label-md text-primary">
<span className="w-2 h-2 bg-primary rounded-full"></span> Active
                                    </span>
</td>
<td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">4 hours ago</td>
<td className="px-6 py-4 text-right">
<button className="text-on-surface-variant hover:text-primary p-2 hover:bg-surface-container-high rounded-full transition-all"><span className="material-symbols-outlined">more_vert</span></button>
</td>
</tr>
<tr className="hover:bg-surface-container-low/50 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-bold">RK</div>
<div>
<p className="font-body-md text-body-md font-semibold text-on-surface">Robert King</p>
<p className="font-caption text-caption text-on-surface-variant">r.king@enterprise.com</p>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="px-2.5 py-1 bg-on-surface-variant/10 text-on-surface-variant rounded-md font-label-md text-label-md">ReadOnly Auditor</span>
</td>
<td className="px-6 py-4">
<span className="flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant opacity-60">
<span className="w-2 h-2 bg-on-surface-variant rounded-full"></span> Offline
                                    </span>
</td>
<td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">2 days ago</td>
<td className="px-6 py-4 text-right">
<button className="text-on-surface-variant hover:text-primary p-2 hover:bg-surface-container-high rounded-full transition-all"><span className="material-symbols-outlined">more_vert</span></button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
{/* AI Configuration Tab */}
<div className={`tab-content space-y-8 ${activeTab === 'ai-config' ? 'block' : 'hidden'}`} id="ai-config">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant">
<div className="flex items-center gap-2 mb-6">
<span className="material-symbols-outlined text-primary">model_training</span>
<h4 className="font-title-lg text-title-lg text-on-surface">Model Selection</h4>
</div>
<div className="space-y-4">
<label className="block group cursor-pointer">
<div className="flex items-center justify-between p-4 border border-primary bg-primary/5 rounded-lg transition-all">
<div className="flex items-center gap-4">
<div className="p-2 bg-primary-container rounded-md">
<span className="material-symbols-outlined text-on-primary-container">auto_awesome</span>
</div>
<div>
<p className="font-body-md font-semibold text-on-surface">Claude 3.5 Sonnet</p>
<p className="font-caption text-on-surface-variant">Highly capable for complex reasoning and extraction.</p>
</div>
</div>
<input defaultChecked className="text-primary focus:ring-primary h-4 w-4" name="model" type="radio"/>
</div>
</label>
<label className="block group cursor-pointer">
<div className="flex items-center justify-between p-4 border border-outline-variant hover:border-primary/50 rounded-lg transition-all">
<div className="flex items-center gap-4">
<div className="p-2 bg-surface-container rounded-md">
<span className="material-symbols-outlined text-on-surface-variant">bolt</span>
</div>
<div>
<p className="font-body-md font-semibold text-on-surface">GPT-4o</p>
<p className="font-caption text-on-surface-variant">Optimized for speed and high-volume procurement tasks.</p>
</div>
</div>
<input className="text-primary focus:ring-primary h-4 w-4" name="model" type="radio"/>
</div>
</label>
</div>
<div className="mt-8 space-y-6">
<TemperatureSlider />
</div>
</div>
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant">
<div className="flex items-center gap-2 mb-6">
<span className="material-symbols-outlined text-primary">terminal</span>
<h4 className="font-title-lg text-title-lg text-on-surface">System Prompting</h4>
</div>
<div className="space-y-4">
<div>
<label className="block font-label-md text-label-md text-on-surface font-semibold mb-2">Primary Copilot Instruction</label>
<textarea className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-4 font-body-md text-body-md focus:ring-2 focus:ring-primary outline-none resize-none" rows="10">You are an Enterprise Procurement AI Copilot. Your primary goal is to assist procurement officers in analyzing contracts, comparing vendor quotes, and ensuring compliance with organization policy #EP-2024. Always prioritize cost-saving opportunities and risk mitigation in your responses. Maintain a professional, data-driven tone.</textarea>
</div>
</div>
</div>
</div>
</div>
{/* Vector Database Tab */}
<div className={`tab-content space-y-8 ${activeTab === 'vector' ? 'block' : 'hidden'}`} id="vector">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant">
<p className="font-label-md text-label-md text-on-surface-variant uppercase">Index Health</p>
<h5 className="font-display-lg text-display-lg text-primary mt-2">99.8%</h5>
<div className="flex items-center gap-2 text-primary font-label-md mt-4">
<span className="material-symbols-outlined text-sm">check_circle</span> Operational
                        </div>
</div>
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant">
<p className="font-label-md text-label-md text-on-surface-variant uppercase">Total Documents</p>
<h5 className="font-display-lg text-display-lg text-on-surface mt-2">14,282</h5>
<p className="font-caption text-on-surface-variant mt-4">+124 indexed today</p>
</div>
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant">
<p className="font-label-md text-label-md text-on-surface-variant uppercase">API Status</p>
<h5 className="font-display-lg text-display-lg text-on-surface mt-2">Active</h5>
<p className="font-caption text-on-surface-variant mt-4">Latency: 42ms</p>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
<div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
<div>
<h4 className="font-title-lg text-title-lg text-on-surface">Index Management</h4>
<p className="font-body-md text-on-surface-variant">Manage vector embeddings for procurement knowledge base.</p>
</div>
<div className="flex gap-2">
<AdminActionButton label="Clear Index" icon="delete" successMessage="Vector database index cleared successfully!" styleClass="px-4 py-2 border border-error text-error rounded-lg font-label-md font-bold hover:bg-error-container/20 transition-colors w-full justify-center" />
<AdminActionButton label="Force Re-index" icon="sync" successMessage="Forced document re-indexing started!" styleClass="px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md font-bold hover:opacity-90 transition-opacity w-full justify-center" />
</div>
</div>
<div className="p-12 flex items-center justify-center bg-background/50">
<div className="text-center max-w-md">
<span className="material-symbols-outlined text-6xl text-outline-variant mb-4">cloud_done</span>
<h5 className="font-title-lg text-title-lg text-on-surface mb-2">All indices synchronized</h5>
<p className="font-body-md text-on-surface-variant">Your vector database is up to date with the latest contract uploads and vendor updates from the ERP system.</p>
</div>
</div>
</div>
</div>
{/* Integrations Tab */}
<div className={`tab-content ${activeTab === 'integrations' ? 'block' : 'hidden'}`} id="integrations">
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
{/* SAP ERP */}
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant hover:shadow-md transition-all group">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-low rounded-lg flex items-center justify-center font-bold text-primary group-hover:bg-primary-container/30 transition-colors">SAP</div>
<span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full font-caption text-caption font-bold">Connected</span>
</div>
<h5 className="font-body-md font-semibold text-on-surface">SAP ERP</h5>
<p className="font-caption text-on-surface-variant mt-2 mb-6 h-10 overflow-hidden">Sync purchase orders, vendor master data, and spend analytics.</p>
<AdminActionButton label="Configure" icon="settings" successMessage="Connection settings saved!" styleClass="w-full py-2 border border-outline text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container-low transition-colors justify-center" />
</div>
{/* Salesforce */}
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant hover:shadow-md transition-all group">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-low rounded-lg flex items-center justify-center font-bold text-primary group-hover:bg-primary-container/30 transition-colors">SF</div>
<span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full font-caption text-caption font-bold">Connected</span>
</div>
<h5 className="font-body-md font-semibold text-on-surface">Salesforce CRM</h5>
<p className="font-caption text-on-surface-variant mt-2 mb-6 h-10 overflow-hidden">Import vendor relationship history and contract negotiation logs.</p>
<AdminActionButton label="Configure" icon="settings" successMessage="Connection settings saved!" styleClass="w-full py-2 border border-outline text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container-low transition-colors justify-center" />
</div>
{/* Slack */}
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant hover:shadow-md transition-all group">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-low rounded-lg flex items-center justify-center font-bold text-primary group-hover:bg-primary-container/30 transition-colors">#</div>
<span className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant rounded-full font-caption text-caption font-bold">Inactive</span>
</div>
<h5 className="font-body-md font-semibold text-on-surface">Slack</h5>
<p className="font-caption text-on-surface-variant mt-2 mb-6 h-10 overflow-hidden">Enable AI-powered procurement notifications and approvals.</p>
<button className="w-full py-2 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:opacity-90 transition-colors">Connect</button>
</div>
{/* MS Teams */}
<div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant hover:shadow-md transition-all group">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-low rounded-lg flex items-center justify-center font-bold text-primary group-hover:bg-primary-container/30 transition-colors">MS</div>
<span className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant rounded-full font-caption text-caption font-bold">Inactive</span>
</div>
<h5 className="font-body-md font-semibold text-on-surface">Microsoft Teams</h5>
<p className="font-caption text-on-surface-variant mt-2 mb-6 h-10 overflow-hidden">Integrate Copilot directly into organizational chat workflows.</p>
<button className="w-full py-2 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:opacity-90 transition-colors">Connect</button>
</div>
</div>
</div>
{/* Audit Logs Tab */}
<div className={`tab-content space-y-6 ${activeTab === 'audit' ? 'block' : 'hidden'}`} id="audit">
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
<div className="p-6 border-b border-outline-variant bg-surface-container-low/30 flex justify-between items-center">
<h4 className="font-title-lg text-title-lg text-on-surface">System Activity Timeline</h4>
<div className="flex gap-2">
<select className="bg-white border border-outline-variant rounded-lg px-3 py-1.5 font-label-md text-label-md outline-none focus:ring-2 focus:ring-primary">
<option>All Events</option>
<option>Security</option>
<option>Configuration</option>
<option>User Access</option>
</select>
</div>
</div>
<div className="p-8">
<div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-outline-variant/30">
{/* Event 1 */}
<div className="relative pl-10">
<div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary z-10">
<span className="material-symbols-outlined text-[14px]">settings</span>
</div>
<div className="flex justify-between items-start">
<div>
<p className="font-body-md font-semibold text-on-surface">System Prompt Modified</p>
<p className="font-body-md text-on-surface-variant mt-1">John Doe updated the global system prompt for Claude 3.5 Sonnet.</p>
<p className="font-caption text-on-surface-variant mt-2">IP: 192.168.1.1</p>
</div>
<span className="font-caption text-on-surface-variant">Today, 10:42 AM</span>
</div>
</div>
{/* Event 2 */}
<div className="relative pl-10">
<div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary z-10">
<span className="material-symbols-outlined text-[14px]">person</span>
</div>
<div className="flex justify-between items-start">
<div>
<p className="font-body-md font-semibold text-on-surface">New User Added</p>
<p className="font-body-md text-on-surface-variant mt-1">Sarah Meyer was granted 'Procurement Manager' access by John Doe.</p>
</div>
<span className="font-caption text-on-surface-variant">Today, 08:15 AM</span>
</div>
</div>
{/* Event 3 */}
<div className="relative pl-10">
<div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-on-surface-variant flex items-center justify-center text-on-primary z-10">
<span className="material-symbols-outlined text-[14px]">link</span>
</div>
<div className="flex justify-between items-start">
<div>
<p className="font-body-md font-semibold text-on-surface">Integration Synchronized</p>
<p className="font-body-md text-on-surface-variant mt-1">SAP ERP automated sync completed successfully. 124 documents updated.</p>
</div>
<span className="font-caption text-on-surface-variant">Yesterday, 11:59 PM</span>
</div>
</div>
{/* Event 4 */}
<div className="relative pl-10">
<div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-error flex items-center justify-center text-on-primary z-10">
<span className="material-symbols-outlined text-[14px]">warning</span>
</div>
<div className="flex justify-between items-start">
<div>
<p className="font-body-md font-semibold text-on-surface">Failed Login Attempt</p>
<p className="font-body-md text-on-surface-variant mt-1">Multiple failed attempts from IP 45.23.12.89 (Unknown location).</p>
</div>
<span className="font-caption text-on-surface-variant">Oct 24, 04:30 PM</span>
</div>
</div>
</div>
<div className="mt-8 text-center">
<button className="font-label-md text-label-md text-primary font-bold hover:underline transition-all">View All Historical Logs</button>
</div>
</div>
</div>
</div>
{/* General Settings Tab */}
<div className={`tab-content space-y-8 ${activeTab === 'general' ? 'block' : 'hidden'}`} id="general">
<div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant max-w-4xl">
<div className="space-y-12">
{/* Appearance */}
<section>
<h4 className="font-title-lg text-title-lg text-on-surface mb-6 border-b border-outline-variant pb-2">Appearance</h4>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div>
<label className="block font-label-md text-label-md text-on-surface font-semibold mb-4">Interface Theme</label>
<div className="flex gap-4">
<button className="flex-1 border-2 border-primary rounded-lg p-3 bg-white hover:bg-surface-container-low transition-colors">
<div className="h-12 w-full bg-background rounded-md mb-2"></div>
<span className="font-label-md text-label-md text-on-surface">Light Mode</span>
</button>
<button className="flex-1 border border-outline-variant rounded-lg p-3 bg-[#0b1c30] dark:bg-[#071424] hover:bg-[#0b1c30] dark:bg-[#071424]/90 transition-colors">
<div className="h-12 w-full bg-on-surface-variant rounded-md mb-2"></div>
<span className="font-label-md text-label-md text-white">Dark Mode</span>
</button>
</div>
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface font-semibold mb-2">Primary Language</label>
<select className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 font-body-md text-body-md outline-none focus:ring-2 focus:ring-primary">
<option>English (United States)</option>
<option>German (Deutsch)</option>
<option>French (Français)</option>
<option>Japanese (日本語)</option>
</select>
</div>
</div>
</section>
{/* Brand Assets */}
<section>
<h4 className="font-title-lg text-title-lg text-on-surface mb-6 border-b border-outline-variant pb-2">Organization Branding</h4>
<div className="space-y-6">
<div className="flex items-center gap-8">
<div className="w-24 h-24 bg-surface-container rounded-lg flex items-center justify-center border-2 border-dashed border-outline-variant">
<span className="material-symbols-outlined text-outline-variant text-4xl">add_photo_alternate</span>
</div>
<div className="flex-1">
<p className="font-body-md font-semibold text-on-surface">Corporate Logo</p>
<p className="font-caption text-on-surface-variant mb-4">SVG or PNG, max 2MB. 512x512 recommended.</p>
<button className="px-4 py-2 bg-surface-container-high text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container-highest transition-colors">Upload New Logo</button>
</div>
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface font-semibold mb-2">Organization Display Name</label>
<input className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-lg p-3 font-body-md text-body-md outline-none focus:ring-2 focus:ring-primary" type="text" value="Enterprise AI Procurement"/>
</div>
</div>
</section>
{/* Security */}
<section>
<h4 className="font-title-lg text-title-lg text-on-surface mb-6 border-b border-outline-variant pb-2">Security &amp; Session</h4>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 bg-error-container/10 border border-error/20 rounded-lg">
<div>
<p className="font-body-md font-semibold text-on-surface">Two-Factor Authentication</p>
<p className="font-caption text-on-surface-variant">Mandatory for all admin users.</p>
</div>
<div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
<div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-lg">
<div>
<p className="font-body-md font-semibold text-on-surface">Session Timeout</p>
<p className="font-caption text-on-surface-variant">Log out users after period of inactivity.</p>
</div>
<select className="bg-transparent border-none font-label-md text-label-md outline-none cursor-pointer focus:ring-0">
<option>30 Minutes</option>
<option>1 Hour</option>
<option>4 Hours</option>
<option>Never</option>
</select>
</div>
</div>
</section>
</div>
</div>
</div>
</div>
</main>


    </>
  );
}
