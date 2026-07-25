"use client";

import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import ReactMarkdown from 'react-markdown';

export default function AiAssistant() {
  const [messages, setMessages] = React.useState<{role: string, content: string}[]>([]);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const sendMessage = async (overrideInput?: any) => {
    const textToSend = typeof overrideInput === 'string' ? overrideInput : input;
    if (!textToSend.trim() || isLoading) return;
    const userMsg = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: textToSend })
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", content: data.response || "Error: Received empty response" }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "model", content: "Error: Could not connect to AI Copilot. Please check if the backend is running and quotas are sufficient." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      
{/*  Standardized Side Navigation  */}
<aside className="w-[280px] h-full fixed left-0 top-0 bg-[#0b1c30] dark:bg-[#071424] dark:bg-surface-container-lowest border-r border-outline-variant flex flex-col py-margin px-4 z-50 transition-all duration-200 ease-in-out">
<div className="mb-10 px-4">
<h1 className="font-headline-md text-headline-md font-bold text-primary-fixed">AI Procurement</h1>
<p className="font-label-md text-label-md text-secondary-fixed-dim">Enterprise Copilot</p>
</div>
<nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/">
<span className="material-symbols-outlined mr-3">dashboard</span>
<span className="font-label-md text-label-md">Dashboard</span>
</a>
{/*  AI Assistant Active Tab  */}
<a className="flex items-center px-4 py-3 border-l-4 border-primary bg-primary/10 text-primary-fixed-dim font-bold transition-all duration-200" href="/ai-assistant">
<span className="material-symbols-outlined mr-3" style={{fontVariationSettings: '"FILL" 1'}}>smart_toy</span>
<span className="font-label-md text-label-md">AI Assistant</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/vendors">
<span className="material-symbols-outlined mr-3">storefront</span>
<span className="font-label-md text-label-md">Vendors</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/contracts">
<span className="material-symbols-outlined mr-3">description</span>
<span className="font-label-md text-label-md">Contracts</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/invoices">
<span className="material-symbols-outlined mr-3">receipt_long</span>
<span className="font-label-md text-label-md">Invoices</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/analytics">
<span className="material-symbols-outlined mr-3">insert_chart</span>
<span className="font-label-md text-label-md">Analytics</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/reports">
<span className="material-symbols-outlined mr-3">assessment</span>
<span className="font-label-md text-label-md">Reports</span>
</a>
<div className="pt-6 pb-2 px-4 text-[10px] font-semibold text-outline tracking-widest uppercase">Management</div>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/ai-agents">
<span className="material-symbols-outlined mr-3">robot_2</span>
<span className="font-label-md text-label-md">AI Agents</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/knowledge-base">
<span className="material-symbols-outlined mr-3">menu_book</span>
<span className="font-label-md text-label-md">Knowledge Base</span>
</a>
<a className="flex items-center px-4 py-3 text-secondary-fixed-dim hover:text-primary-fixed hover:bg-white/5 transition-all duration-200" href="/administration">
<span className="material-symbols-outlined mr-3">admin_panel_settings</span>
<span className="font-label-md text-label-md">Administration</span>
</a>
</nav>
<div className="mt-auto px-4 py-4 border-t border-white/10">
<div className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
<img alt="Marcus Thorne Profile" className="w-10 h-10 rounded-full border border-primary-fixed/30 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBesWN3FhFMYD5kcsZ0XlgRorX7YY0Xm0MaJeBRAnuaUrfTRBxHi8lts8ijpWNPJ3Y9aorgG47Kq6KR8YBejtGk50gwgwSDxqM5Oqta_RslFx2Ov5Fn_dltcl8BKHLe3PetKYOM8Wi6-2-B1YaX70Bd_Z2lURT23mRKXzlRDqGjPHseuxkdVhBf5tvAhK2vh100g7phIPyS2h6OMdYUTlNn2tw79tdk0-hX_ItcKxjjokm6kFFt6prZ8V-NzrLijU40f1ZoH2V5qGA"/>
<div className="overflow-hidden">
<p className="text-on-primary text-[13px] font-semibold truncate">Marcus Thorne</p>
<p className="text-on-primary/50 text-[11px] truncate uppercase tracking-tighter">Admin Account</p>
</div>
</div>
</div>
</aside>
{/*  Standardized Header Layout  */}
<header className="h-[64px] fixed top-0 right-0 w-[calc(100%-280px)] bg-[#0b1c30] dark:bg-[#071424]/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-gutter z-40">
<div className="flex items-center w-1/2">
<div className="relative w-full max-w-md group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant font-label-md">search</span>
<input className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary transition-all outline-none text-on-background" placeholder="Search procurement data, vendors, or AI insights..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-4">
<ThemeToggle />
<button className="p-2 text-outline-variant hover:bg-surface-container-low rounded-full transition-colors relative">
<span className="material-symbols-outlined">notifications</span>
<span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-on-background"></span>
</button>
<div className="h-8 w-px bg-outline-variant mx-2"></div>
<div className="flex items-center gap-3 cursor-pointer hover:bg-surface-container-low p-1 rounded-lg transition-colors">
<div className="text-right hidden xl:block">
<p className="font-label-md text-label-md font-bold text-on-surface-variant leading-none">Jameson Holt</p>
<p className="text-[10px] text-outline uppercase tracking-tighter">Chief Procurement Officer</p>
</div>
<img alt="Jameson Holt" className="w-10 h-10 rounded-full border-2 border-primary/50 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1l0yhFTSzzfdQkngs2yT5S6t3qXqKW3MGqbeFoLCignkmLbBHg7TOQ3D1w6ZxMVwLi-DDzfC-baHa612nEaXD8BXDhxUyoCCYmC5LSiZdxv-7l73d0OGCnQkTKT_0deRb0t2xTfoVs5znwKoXuEzQvKiVaa3uTxEesCVMw3OoLrZCO9Q6aPJUyf7cGM_9BUBc8IfXBY2WiMV-38YvwfTZV1M_q3szC9fOwGWAsAdBwWoDch654AOBNeSBwiwBk8bNUfVVgvtiNM"/>
</div>
</div>
</header>
{/*  Main Content Canvas  */}
<main className="ml-[280px] mt-[64px] h-[calc(100vh-64px)] overflow-hidden flex">
{/*  Left Panel: Chat History & Templates  */}
<div className="w-80 h-full border-r border-outline-variant bg-surface flex flex-col p-6 overflow-y-auto">
<section className="mb-8">
<div className="flex items-center justify-between mb-4">
<h3 className="font-label-md text-label-md text-outline-variant uppercase tracking-wider font-bold">Prompt Templates</h3>
<span className="material-symbols-outlined text-[18px] text-primary">auto_awesome</span>
</div>
<div className="space-y-2">
<button onClick={() => sendMessage("Summarize Contract")} className="w-full text-left p-3 rounded-lg border border-outline-variant/30 bg-surface-container hover:bg-primary/10 hover:border-primary transition-all group">
<p className="font-body-md text-body-md font-semibold text-on-background">Summarize Contract</p>
<p className="font-caption text-caption text-outline-variant">Extract key terms &amp; obligations</p>
</button>
<button onClick={() => sendMessage("Compare Vendors")} className="w-full text-left p-3 rounded-lg border border-outline-variant/30 bg-surface-container hover:bg-primary/10 hover:border-primary transition-all group">
<p className="font-body-md text-body-md font-semibold text-on-background">Compare Vendors</p>
<p className="font-caption text-caption text-outline-variant">Cost vs SLA performance</p>
</button>
<button onClick={() => sendMessage("Analyze Risk")} className="w-full text-left p-3 rounded-lg border border-outline-variant/30 bg-surface-container hover:bg-primary/10 hover:border-primary transition-all group">
<p className="font-body-md text-body-md font-semibold text-on-background">Analyze Risk</p>
<p className="font-caption text-caption text-outline-variant">Identify potential supply gaps</p>
</button>
</div>
</section>
<section>
<h3 className="font-label-md text-label-md text-outline-variant uppercase tracking-wider font-bold mb-4">Chat History</h3>
<div className="space-y-6">
<div>
<p className="font-caption text-caption font-bold text-outline mb-2">Today</p>
<div className="space-y-1">
<button className="w-full text-left px-3 py-2 rounded-lg bg-primary/20 text-primary-fixed-dim font-body-md text-body-md truncate border-l-2 border-primary">
                            Maersk Force Majeure Clause
                        </button>
<button className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-outline-variant font-body-md text-body-md truncate">
                            Hapag-Lloyd Renewal Terms
                        </button>
</div>
</div>
<div>
<p className="font-caption text-caption font-bold text-outline mb-2">Yesterday</p>
<div className="space-y-1">
<button className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-outline-variant font-body-md text-body-md truncate">
                            Logistics Vendor Tiering 2025
                        </button>
<button className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-outline-variant font-body-md text-body-md truncate">
                            Risk Assessment: Suez Canal
                        </button>
</div>
</div>
</div>
</section>
</div>
{/*  Center Panel: Active Chat Window  */}
<div className="flex-1 flex flex-col bg-background relative">
{/*  Chat Content  */}
<div className="flex-1 overflow-y-auto chat-container p-gutter space-y-8 max-w-4xl mx-auto w-full pb-32">
{messages.map((msg, i) => (
  msg.role === 'user' ? (
    <div key={i} className="flex flex-col items-end gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-[80%] bg-primary text-on-primary p-4 rounded-2xl rounded-tr-none shadow-md">
        <p className="font-body-lg text-body-lg whitespace-pre-wrap">{msg.content}</p>
      </div>
    </div>
  ) : (
    <div key={i} className="flex gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
      <div className="w-10 h-10 shrink-0 bg-[#0b1c30] dark:bg-[#071424] rounded-xl flex items-center justify-center border border-primary/30 shadow-lg mt-1">
        <span className="material-symbols-outlined text-primary-fixed-dim text-2xl" style={{fontVariationSettings: '"FILL" 1'}}>smart_toy</span>
      </div>
      <div className="flex-1 max-w-[85%] space-y-4">
        <div className="glass-panel p-6 rounded-2xl rounded-tl-none shadow-xl border border-outline-variant/10">
          <div className="font-body-lg text-body-lg text-on-background leading-relaxed opacity-90 markdown-body">
            <ReactMarkdown 
              components={{
                p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-3 space-y-1" {...props} />,
                li: ({node, ...props}) => <li className="" {...props} />,
                strong: ({node, ...props}) => <strong className="font-semibold text-primary" {...props} />,
                table: ({node, ...props}) => <div className="overflow-x-auto mb-4 border border-outline-variant/30 rounded-lg"><table className="min-w-full text-left border-collapse" {...props} /></div>,
                th: ({node, ...props}) => <th className="bg-surface-container-high border-b border-outline-variant/30 p-3 font-semibold text-primary" {...props} />,
                td: ({node, ...props}) => <td className="border-b border-outline-variant/10 p-3" {...props} />,
                h1: ({node, ...props}) => <h1 className="text-xl font-bold mb-3 mt-4 text-on-surface" {...props} />,
                h2: ({node, ...props}) => <h2 className="text-lg font-bold mb-3 mt-4 text-on-surface" {...props} />,
                h3: ({node, ...props}) => <h3 className="text-md font-bold mb-2 mt-3 text-on-surface" {...props} />,
              }}
            >
              {msg.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  )
))}
{isLoading && (
  <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-6">
    <div className="w-10 h-10 shrink-0 bg-[#0b1c30] dark:bg-[#071424] dark:bg-surface-container-lowest rounded-xl flex items-center justify-center border border-primary/30 shadow-lg">
      <span className="material-symbols-outlined text-primary-fixed-dim text-2xl animate-spin" style={{fontVariationSettings: '"FILL" 1'}}>sync</span>
    </div>
    <div className="flex items-center text-primary-fixed-dim">Agent is thinking...</div>
  </div>
)}
{messages.length === 0 && !isLoading && (
  <div className="flex items-center justify-center h-full">
    <p className="text-outline-variant text-lg">Start a conversation with your AI Procurement Copilot.</p>
  </div>
)}
</div>
{/*  Input Bar  */}
<div className="absolute bottom-0 left-0 right-0 p-8 pt-0 bg-gradient-to-t from-[#0b1c30] via-[#0b1c30] to-transparent pointer-events-none">
<div className="max-w-4xl mx-auto w-full pointer-events-auto">
<div className="bg-surface-container-low shadow-2xl rounded-2xl border border-outline-variant/30 p-2 flex items-end gap-2 focus-within:ring-2 focus-within:ring-primary/40 transition-all">
<div className="flex gap-1 p-2">
<button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/5 text-outline-variant transition-colors" title="Upload Document">
<span className="material-symbols-outlined">attach_file</span>
</button>
<button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/5 text-outline-variant transition-colors" title="Voice Input">
<span className="material-symbols-outlined">mic</span>
</button>
</div>
<textarea 
  className="flex-1 bg-transparent border-none focus:ring-0 py-4 px-2 text-body-lg resize-none min-h-[60px] max-h-[200px] text-on-background placeholder-outline-variant/50 outline-none" 
  placeholder="Ask anything about your contracts, vendors, or invoices..." 
  rows={1} 
  style={{lineHeight: '1.5'}}
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }}
></textarea>
<div className="p-2">
<button 
  className="bg-primary text-on-primary w-12 h-12 rounded-xl flex items-center justify-center shadow-lg hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
  onClick={sendMessage}
  disabled={isLoading || !input.trim()}
>
<span className="material-symbols-outlined" style={{fontVariationSettings: '"FILL" 1'}}>send</span>
</button>
</div>
</div>
<div className="mt-3 flex justify-center gap-6">
<div className="flex items-center gap-1.5 text-outline-variant font-label-md text-label-md">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        AI Processing Active
                    </div>
<div className="flex items-center gap-1.5 text-outline-variant font-label-md text-label-md">
<span className="material-symbols-outlined text-[14px]">encrypted</span>
                        Enterprise Data Secure
                    </div>
</div>
</div>
</div>
</div>
{/*  Right Detail Panel  */}
<div className="w-14 h-full border-l border-outline-variant bg-surface flex flex-col items-center py-6 gap-6">
<button className="p-3 rounded-xl hover:bg-primary/20 text-primary-fixed-dim transition-colors" title="Source Documents">
<span className="material-symbols-outlined" style={{fontVariationSettings: '"FILL" 1'}}>description</span>
</button>
<button className="p-3 rounded-xl hover:bg-white/5 text-outline-variant transition-colors" title="Relevant Contacts">
<span className="material-symbols-outlined">contact_page</span>
</button>
<button className="p-3 rounded-xl hover:bg-white/5 text-outline-variant transition-colors" title="Market Trends">
<span className="material-symbols-outlined">trending_up</span>
</button>
<div className="h-px w-6 bg-outline-variant/30"></div>
<button className="p-3 rounded-xl hover:bg-white/5 text-outline-variant transition-colors" title="Help Center">
<span className="material-symbols-outlined">help_center</span>
</button>
</div>
</main>


    </>
  );
}
