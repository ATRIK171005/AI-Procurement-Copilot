import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Contracts() {
  return (
    <>
      
{/* Standardized SideNavBar from {{DATA:COMPONENTS:COMPONENTS_15}} */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] border-r border-outline-variant flex flex-col py-margin px-4 z-50">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto sidebar-scroll">
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/">
<span className="material-symbols-outlined mr-3" data-icon="dashboard">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/ai-assistant">
<span className="material-symbols-outlined mr-3" data-icon="smart_toy">smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/vendors">
<span className="material-symbols-outlined mr-3" data-icon="storefront">storefront</span>
<span className="font-label-md text-label-md">Vendors</span>
</a>
{/* ACTIVE ITEM: Contracts */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-on-secondary-fixed-variant text-primary-fixed-dim font-bold transition-all duration-200" href="/contracts">
<span className="material-symbols-outlined mr-3" data-icon="description">description</span>
<span className="font-label-md text-label-md">Contracts</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/invoices">
<span className="material-symbols-outlined mr-3" data-icon="receipt_long">receipt_long</span>
<span className="font-label-md text-label-md">Invoices</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/analytics">
<span className="material-symbols-outlined mr-3" data-icon="insert_chart">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<div className="pt-6 pb-2 px-4 text-[10px] font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/ai-agents">
<span className="material-symbols-outlined mr-3" data-icon="robot_2">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/knowledge-base">
<span className="material-symbols-outlined mr-3" data-icon="menu_book">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/reports">
<span className="material-symbols-outlined mr-3" data-icon="assessment">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="#">
<span className="material-symbols-outlined mr-3" data-icon="notifications">notifications</span>
<span className="font-label-md text-label-md">Notifications</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="/administration">
<span className="material-symbols-outlined mr-3" data-icon="admin_panel_settings">admin_panel_settings</span>
<span className="font-label-md text-label-md">Administration</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-on-secondary-fixed-variant/50 transition-all duration-200 rounded-lg group" href="#">
<span className="material-symbols-outlined mr-3" data-icon="settings">settings</span>
<span className="font-label-md text-label-md">Settings</span>
</a>
</nav>
<div className="mt-auto px-4 py-4 border-t border-on-secondary-fixed-variant/30 flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Organization Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNeS4VIKl8yGWj25UpmhZn0GX6KUSox7XK2aIYp49Ds8x67odrjK2o1kaMVYp-jvjSUzzL2khwpaPrTZo_ertyoRQAjNoFQ9kDwkXjlMkMjwhjUl_IBlnegnEfStWjap_s4utECwBmBsTDPMsEZtbV4XsreA0mJ0LdTc3WcqCLACGJzbdLGUBd1DTU_LxaxeCj-VH0_RSdMFBSnb0x0Fj0w5DLsSY4fOqSeHy-b-BIdAJT_OtWh5-UoDJ_s-tmMlL_6rNmg4ursPo"/>
</div>
<div className="flex flex-col">
<span className="text-white font-label-md text-label-md font-bold">Global Ops</span>
<span className="text-secondary-fixed-dim text-[10px]">Tier 1 Organization</span>
</div>
</div>
</aside>
{/* Main Content Area Wrapper */}
<div className="ml-[280px] min-h-screen flex flex-col">
{/* Standardized TopNavBar from {{DATA:COMPONENTS:COMPONENTS_15}} / /ai-agents */}
<header className="h-header_height fixed top-0 right-0 w-[calc(100%-280px)] bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40">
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
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" data-alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/* Page Content */}
<main className="mt-[64px] p-margin max-w-container_max mx-auto w-full">
{/* Page Header */}
<div className="flex justify-between items-end mb-8">
<div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Contract Repository</h1>
<p className="text-on-surface-variant font-body-md text-body-md mt-1">Manage, analyze, and track your global logistics MSAs and service agreements.</p>
</div>
<button className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md hover:opacity-90 transition-opacity shadow-sm">
<span className="material-symbols-outlined" data-icon="upload_file">upload_file</span>
<span>Upload New Contract</span>
</button>
</div>
{/* Filter Tabs */}
<div className="flex items-center gap-8 border-b border-outline-variant mb-8">
<button className="pb-4 px-2 text-primary font-bold border-b-2 border-primary text-body-md font-body-md transition-colors">
                All Contracts <span className="ml-1 px-2 py-0.5 bg-primary-container text-on-primary-container rounded-full text-caption">124</span>
</button>
<button className="pb-4 px-2 text-on-surface-variant hover:text-primary text-body-md font-body-md transition-colors">
                Expiring Soon <span className="ml-1 px-2 py-0.5 bg-error-container text-on-error-container rounded-full text-caption">12</span>
</button>
<button className="pb-4 px-2 text-on-surface-variant hover:text-primary text-body-md font-body-md transition-colors">
                Drafts <span className="ml-1 px-2 py-0.5 bg-surface-container-high text-on-surface-variant rounded-full text-caption">8</span>
</button>
</div>
{/* Grid Layout */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
{/* Contract Card 1 */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col hover:shadow-lg transition-shadow duration-300">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="local_shipping">local_shipping</span>
</div>
<span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-tertiary-container/20 text-tertiary-fixed-dim">Active</span>
</div>
<div className="mb-4">
<h3 className="font-title-lg text-title-lg text-on-surface leading-tight">Maersk Global MSA 2024</h3>
<p className="text-on-surface-variant text-caption font-caption mt-1">Vendor: A.P. Moller-Maersk</p>
</div>
<div className="space-y-3 mb-6">
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Type</span>
<span className="font-medium">Global Freight MSA</span>
</div>
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Expiry</span>
<span className="font-medium">Dec 12, 2024</span>
</div>
</div>
<div className="mt-auto pt-4 border-t border-outline-variant flex gap-3">
<button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-container text-on-primary-container rounded-lg text-label-md font-label-md hover:bg-primary-container/80 transition-colors">
<span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
                        AI Summary
                    </button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors" title="Analyze">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Contract Card 2 */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col hover:shadow-lg transition-shadow duration-300 relative">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="warehouse">warehouse</span>
</div>
<span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-error-container text-error">Priority</span>
</div>
<div className="mb-4">
<h3 className="font-title-lg text-title-lg text-on-surface leading-tight">DHL Warehousing - SE Asia</h3>
<p className="text-on-surface-variant text-caption font-caption mt-1">Vendor: DHL Global Forwarding</p>
</div>
<div className="space-y-3 mb-6">
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Type</span>
<span className="font-medium">Storage Agreement</span>
</div>
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Expiry</span>
<span className="font-medium text-error font-bold">Mar 15, 2024</span>
</div>
</div>
<div className="mt-auto pt-4 border-t border-outline-variant flex gap-3">
<button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-container text-on-primary-container rounded-lg text-label-md font-label-md hover:bg-primary-container/80 transition-colors">
<span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
                        AI Summary
                    </button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Contract Card 3 */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col hover:shadow-lg transition-shadow duration-300">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="flight">flight</span>
</div>
<span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-secondary-container text-on-secondary-container">Active</span>
</div>
<div className="mb-4">
<h3 className="font-title-lg text-title-lg text-on-surface leading-tight">FedEx Express SLA</h3>
<p className="text-on-surface-variant text-caption font-caption mt-1">Vendor: FedEx Corp</p>
</div>
<div className="space-y-3 mb-6">
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Type</span>
<span className="font-medium">Air Freight SLA</span>
</div>
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Expiry</span>
<span className="font-medium">Aug 22, 2025</span>
</div>
</div>
<div className="mt-auto pt-4 border-t border-outline-variant flex gap-3">
<button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-container text-on-primary-container rounded-lg text-label-md font-label-md hover:bg-primary-container/80 transition-colors">
<span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
                        AI Summary
                    </button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Contract Card 4 */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col hover:shadow-lg transition-shadow duration-300">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="anchor">anchor</span>
</div>
<span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-tertiary-container/20 text-tertiary-fixed-dim">Active</span>
</div>
<div className="mb-4">
<h3 className="font-title-lg text-title-lg text-on-surface leading-tight">MSC Port Services 2024</h3>
<p className="text-on-surface-variant text-caption font-caption mt-1">Vendor: MSC Mediterranean Shipping</p>
</div>
<div className="space-y-3 mb-6">
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Type</span>
<span className="font-medium">Port Handling Agreement</span>
</div>
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Expiry</span>
<span className="font-medium">Jan 30, 2025</span>
</div>
</div>
<div className="mt-auto pt-4 border-t border-outline-variant flex gap-3">
<button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-container text-on-primary-container rounded-lg text-label-md font-label-md hover:bg-primary-container/80 transition-colors">
<span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
                        AI Summary
                    </button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Contract Card 5 */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col hover:shadow-lg transition-shadow duration-300">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="gavel">gavel</span>
</div>
<span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-surface-container-high text-on-surface-variant">Draft</span>
</div>
<div className="mb-4">
<h3 className="font-title-lg text-title-lg text-on-surface leading-tight">UPS Supply Chain Master</h3>
<p className="text-on-surface-variant text-caption font-caption mt-1">Vendor: UPS Supply Chain Solutions</p>
</div>
<div className="space-y-3 mb-6">
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Type</span>
<span className="font-medium">Master Services</span>
</div>
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Expiry</span>
<span className="font-medium text-on-surface-variant italic">Not Set</span>
</div>
</div>
<div className="mt-auto pt-4 border-t border-outline-variant flex gap-3">
<button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-container text-on-primary-container rounded-lg text-label-md font-label-md hover:bg-primary-container/80 transition-colors">
<span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
                        AI Summary
                    </button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
{/* Contract Card 6 */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col hover:shadow-lg transition-shadow duration-300">
<div className="flex justify-between items-start mb-4">
<div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="inventory">inventory</span>
</div>
<span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-tertiary-container/20 text-tertiary-fixed-dim">Active</span>
</div>
<div className="mb-4">
<h3 className="font-title-lg text-title-lg text-on-surface leading-tight">Kuehne+Nagel 3PL Contract</h3>
<p className="text-on-surface-variant text-caption font-caption mt-1">Vendor: Kuehne+Nagel</p>
</div>
<div className="space-y-3 mb-6">
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Type</span>
<span className="font-medium">3PL Logistics Service</span>
</div>
<div className="flex justify-between items-center text-body-md">
<span className="text-on-surface-variant">Expiry</span>
<span className="font-medium">Nov 05, 2026</span>
</div>
</div>
<div className="mt-auto pt-4 border-t border-outline-variant flex gap-3">
<button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-container text-on-primary-container rounded-lg text-label-md font-label-md hover:bg-primary-container/80 transition-colors">
<span className="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>
                        AI Summary
                    </button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="analytics">analytics</span>
</button>
</div>
</div>
</div>
{/* Empty State Illustration */}
<div className="mt-12 p-8 border border-dashed border-outline-variant rounded-2xl bg-surface-container-low flex flex-col items-center justify-center text-center">
<div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mb-4">
<span className="material-symbols-outlined text-primary text-4xl" data-icon="add_moderator">add_moderator</span>
</div>
<h2 className="font-headline-md text-headline-md text-on-surface">Secure Repository</h2>
<p className="max-w-md text-on-surface-variant text-body-md mt-2">All uploaded contracts are processed by our Enterprise AI for risk mitigation, clause detection, and lifecycle management.</p>
</div>
</main>
</div>
{/* AI Overlay FAB */}
<div className="fixed bottom-8 right-8 z-50">
<button className="w-14 h-14 bg-[#0b1c30] dark:bg-[#071424] text-primary-fixed shadow-2xl rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group" id="ai-fab">
<span className="material-symbols-outlined text-[28px]" data-icon="smart_toy" >smart_toy</span>
<div className="absolute right-16 bg-[#0b1c30] dark:bg-[#071424] text-white px-4 py-2 rounded-lg text-label-md font-label-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Ask Copilot about Repository
        </div>
</button>
</div>


    </>
  );
}
