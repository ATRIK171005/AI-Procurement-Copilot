import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Paperclip,
  AtSign,
  Send,
  Sparkles,
  Database,
  FileText,
  ChevronDown,
  Bot,
  Copy,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type Source = { name: string; type: "pdf" | "sql" };
type Msg = {
  id: string;
  role: "user" | "ai";
  content: React.ReactNode;
  sources?: Source[];
  tools?: { label: string; kind: "sql" | "rag" }[];
};

const SUGGESTIONS = [
  "Summarize Q4 vendor renewals at risk",
  "Which contracts expire in the next 60 days?",
  "Show top 5 vendors by spend growth",
  "Flag SLA clauses below 99.9% uptime",
];

const VENDORS = [
  "Kraft Logistics",
  "Apex Hosting",
  "Global Freight",
  "TechCorp Supply",
  "NexGen AI Solutions",
  "CloudScale Systems",
  "Acme Facilities"
];

const initial: Msg[] = [
  {
    id: "u1",
    role: "user",
    content:
      "What's our total exposure with Kraft Logistics next quarter, and are there any SLA red flags?",
  },
  {
    id: "a1",
    role: "ai",
    tools: [
      { label: "erp.spend_by_vendor", kind: "sql" },
      { label: "Kraft_SLA_2026.pdf", kind: "rag" },
    ],
    content: (
      <div className="space-y-3 text-[13.5px] leading-relaxed">
        <p>
          Based on ERP data and the current supplier agreement, Kraft Logistics represents{" "}
          <span className="font-semibold text-foreground">$382,400</span> in projected Q1 spend
          across 4 active POs — a{" "}
          <span className="text-[color:var(--warning)]">+18% increase</span> vs Q4.
        </p>
        <div className="rounded-lg border border-border/70 bg-background/40 p-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Key exposure
          </div>
          <ul className="mt-2 space-y-1.5 text-[12.5px]">
            <li>• PO #48221 — Refrigerated freight, $142K (auto-renew)</li>
            <li>• PO #48590 — Last-mile fleet, $98K</li>
            <li>• PO #48733 — Warehouse ops, $76K</li>
            <li>• PO #48901 — Cross-dock services, $66K</li>
          </ul>
        </div>
        <p>
          Two SLA clauses raise concern:{" "}
          <span className="text-[color:var(--danger)] font-medium">§4.2 penalty cap</span> is set
          at 5% (industry standard: 15%), and{" "}
          <span className="text-[color:var(--danger)] font-medium">§7.1 uptime</span> is 98.5% —
          below your policy floor of 99.5%.
        </p>
      </div>
    ),
    sources: [
      { name: "Kraft_SLA_2026.pdf", type: "pdf" },
      { name: "erp.spend_by_vendor", type: "sql" },
      { name: "Vendor_Policy_v3.pdf", type: "pdf" },
    ],
  },
];

export function ChatView() {
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertToken = (token: string) => {
    setInput(prev => prev + (prev.endsWith(" ") || !prev ? token : " " + token));
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.selectionStart = textareaRef.current.value.length;
        textareaRef.current.selectionEnd = textareaRef.current.value.length;
      }
    }, 10);
  };

  const selectVendor = (vendor: string) => {
    setInput((prev) => {
      const words = prev.split(" ");
      words.pop(); // remove the partial @tag
      return [...words, `@${vendor} `].join(" ").trimStart();
    });
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.selectionStart = textareaRef.current.value.length;
        textareaRef.current.selectionEnd = textareaRef.current.value.length;
      }
    }, 10);
  };

  // Tagging logic
  const words = input.split(" ");
  const lastWord = words[words.length - 1];
  const isTagging = lastWord.startsWith("@");
  const tagQuery = isTagging ? lastWord.slice(1).toLowerCase() : "";
  const filteredVendors = isTagging
    ? VENDORS.filter(v => v.toLowerCase().includes(tagQuery))
    : [];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;
    const uid = crypto.randomUUID();
    setMessages((m) => [...m, { id: uid, role: "user", content }]);
    setInput("");
    setThinking(true);
    
    try {
      const res = await fetch("http://127.0.0.1:8002/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: content })
      });
      const data = await res.json();
      
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "ai",
          content: (
            <div className="space-y-2 text-[13.5px] leading-relaxed">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  table: ({node, ...props}) => (
                    <div className="my-4 w-full overflow-hidden rounded-md border border-border/70 bg-background/30">
                      <table className="w-full text-left text-sm" {...props} />
                    </div>
                  ),
                  th: ({node, ...props}) => <th className="border-b border-border/80 bg-muted/30 px-3 py-2 font-medium text-foreground" {...props} />,
                  td: ({node, ...props}) => <td className="border-b border-border/40 px-3 py-2.5 text-muted-foreground last:border-0" {...props} />,
                  a: ({node, ...props}) => <a className="text-primary hover:underline" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-semibold text-foreground" {...props} />,
                  ul: ({node, ...props}) => <ul className="ml-4 list-disc space-y-1 my-2" {...props} />,
                  ol: ({node, ...props}) => <ol className="ml-4 list-decimal space-y-1 my-2" {...props} />,
                }}
              >
                {data.response || "No response received."}
              </ReactMarkdown>
            </div>
          ),
        },
      ]);
    } catch (err: any) {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "ai",
          content: (
            <div className="space-y-2 text-[13.5px] leading-relaxed text-red-500">
              Error connecting to AI agent: {err.message}
            </div>
          ),
        },
      ]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8.5rem)] max-w-4xl flex-col">
      {/* Model bar */}
      <div className="mb-3 flex items-center justify-between rounded-xl border border-border/70 bg-card/60 px-4 py-2.5 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-primary to-[var(--brand-glow)] text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="text-[13px] font-semibold">Procurement Copilot</div>
            <div className="text-[10.5px] text-muted-foreground">
              OKF · SQL Agent · Memory Graph (Markdown)
            </div>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-[12px] text-muted-foreground hover:text-foreground">
          gpt-copilot-4o <ChevronDown className="ml-1 h-3 w-3" />
        </Button>
      </div>

      {/* Chat scroll */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-2">
        <div className="space-y-6 pb-4">
          {messages.map((m) => (m.role === "user" ? <UserBubble key={m.id} msg={m} /> : <AiBubble key={m.id} msg={m} />))}
          {thinking && <ThinkingBubble />}
        </div>
      </div>

      {/* Suggestions (only if short) */}
      {messages.length <= 2 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-border/70 bg-card/50 px-3 py-1.5 text-[11.5px] text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Sticky composer */}
      <div className="sticky bottom-0 rounded-2xl border border-border/80 bg-card/70 p-2 shadow-[0_0_40px_-20px_var(--brand-glow)] backdrop-blur-xl">
        
        {/* Vendor Tagging Popup */}
        {isTagging && filteredVendors.length > 0 && (
          <div className="absolute bottom-[calc(100%+8px)] left-2 z-50 min-w-[200px] overflow-hidden rounded-xl border border-border/80 bg-background/95 p-1 shadow-xl backdrop-blur-xl">
            <div className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Select Vendor
            </div>
            <div className="flex max-h-[160px] flex-col overflow-y-auto">
              {filteredVendors.map((vendor) => (
                <button
                  key={vendor}
                  onClick={() => selectVendor(vendor)}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[9px] font-semibold">
                    {vendor.charAt(0)}
                  </div>
                  {vendor}
                </button>
              ))}
            </div>
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={2}
          placeholder="Ask the copilot — @tag a vendor, contract, or ERP table…"
          className="w-full resize-none rounded-xl bg-transparent px-3 py-2 text-[14px] outline-none placeholder:text-muted-foreground"
        />
        <div className="mt-1 flex items-center gap-1.5 px-1.5 pb-1">
          <IconChip icon={AtSign} label="Tag" onClick={() => insertToken("@")} />
          <IconChip icon={Paperclip} label="Attach" onClick={() => insertToken("📎 ")} />
          <IconChip icon={Database} label="ERP" onClick={() => insertToken("/erp ")} />
          <div className="ml-auto flex items-center gap-2 text-[10.5px] text-muted-foreground">
            <span className="hidden sm:inline">Shift + Enter for newline</span>
            <Button
              onClick={() => send()}
              size="sm"
              className="h-8 gap-1.5 bg-gradient-to-r from-primary to-[var(--brand-glow)] px-3 text-primary-foreground shadow-[0_0_16px_-4px_var(--brand-glow)]"
            >
              <Send className="h-3.5 w-3.5" /> Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconChip({ icon: Icon, label, onClick }: { icon: typeof AtSign; label: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-background/50 px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
      <Icon className="h-3 w-3" />
      {label}
    </button>
  );
}

function UserBubble({ msg }: { msg: Msg }) {
  return (
    <div className="flex justify-end gap-3">
      <div className="max-w-[80%] rounded-2xl rounded-tr-md border border-border/70 bg-secondary/70 px-4 py-3 text-[13.5px] leading-relaxed shadow-sm">
        {msg.content}
      </div>
      <Avatar className="h-8 w-8 border border-border/70">
        <AvatarFallback className="bg-secondary text-[11px] font-semibold">MK</AvatarFallback>
      </Avatar>
    </div>
  );
}

function AiBubble({ msg }: { msg: Msg }) {
  return (
    <div className="flex gap-3">
      <div className="relative mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary to-[var(--brand-glow)] text-primary-foreground shadow-[0_0_18px_-4px_var(--brand-glow)]">
        <Bot className="h-4 w-4" />
      </div>
      <div className="max-w-[85%] flex-1">
        {msg.tools && (
          <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>Ran</span>
            {msg.tools.map((t) => (
              <span
                key={t.label}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono",
                  t.kind === "sql"
                    ? "border-[color:var(--chart-2)]/40 bg-[color:var(--chart-2)]/10 text-[color:var(--chart-2)]"
                    : "border-primary/40 bg-primary/10 text-primary",
                )}
              >
                {t.kind === "sql" ? <Database className="h-2.5 w-2.5" /> : <FileText className="h-2.5 w-2.5" />}
                {t.label}
              </span>
            ))}
          </div>
        )}
        <div className="rounded-2xl rounded-tl-md border border-border/70 bg-card/70 px-4 py-3 backdrop-blur">
          {msg.content}
          {msg.sources && (
            <div className="mt-4 border-t border-border/60 pt-3">
              <div className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
                Sources
              </div>
              <div className="flex flex-wrap gap-1.5">
                {msg.sources.map((s) => (
                  <button
                    key={s.name}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {s.type === "pdf" ? (
                      <FileText className="h-3 w-3 text-primary" />
                    ) : (
                      <Database className="h-3 w-3 text-[color:var(--chart-2)]" />
                    )}
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="mt-1.5 flex items-center gap-1 pl-1 text-muted-foreground">
          <MicroBtn icon={Copy} />
          <MicroBtn icon={ThumbsUp} />
          <MicroBtn icon={ThumbsDown} />
        </div>
      </div>
    </div>
  );
}

function MicroBtn({ icon: Icon }: { icon: typeof Copy }) {
  return (
    <button className="grid h-6 w-6 place-items-center rounded-md transition-colors hover:bg-card/70 hover:text-foreground">
      <Icon className="h-3 w-3" />
    </button>
  );
}

function ThinkingBubble() {
  return (
    <div className="flex gap-3">
      <div className="pulse-glow relative mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary to-[var(--brand-glow)] text-primary-foreground">
        <Bot className="h-4 w-4" />
      </div>
      <div className="rounded-2xl rounded-tl-md border border-primary/30 bg-card/70 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
          <span>Querying vector DB & ERP</span>
          <span className="flex items-center gap-0.5">
            <span className="thinking-dot inline-block h-1 w-1 rounded-full bg-primary" />
            <span className="thinking-dot inline-block h-1 w-1 rounded-full bg-primary" />
            <span className="thinking-dot inline-block h-1 w-1 rounded-full bg-primary" />
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-[10px] text-primary">
            <Database className="mr-1 h-2.5 w-2.5" /> SQL agent
          </Badge>
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-[10px] text-primary">
            <FileText className="mr-1 h-2.5 w-2.5" /> OKF · Markdown
          </Badge>
        </div>
      </div>
    </div>
  );
}
