import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Clock,
  Bot,
  FileText,
  Upload,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Activity,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const allSpendData = [
  { m: "Aug 24", spend: 180, saved: 12 },
  { m: "Sep 24", spend: 200, saved: 14 },
  { m: "Oct 24", spend: 195, saved: 18 },
  { m: "Nov 24", spend: 220, saved: 22 },
  { m: "Dec 24", spend: 240, saved: 26 },
  { m: "Jan 25", spend: 265, saved: 32 },
  { m: "Feb 25", spend: 250, saved: 28 },
  { m: "Mar 25", spend: 280, saved: 35 },
  { m: "Apr 25", spend: 290, saved: 40 },
  { m: "May 25", spend: 310, saved: 45 },
  { m: "Jun 25", spend: 300, saved: 48 },
  { m: "Jul 25", spend: 320, saved: 50 },
  { m: "Aug 25", spend: 280, saved: 22 },
  { m: "Sep 25", spend: 310, saved: 34 },
  { m: "Oct 25", spend: 295, saved: 28 },
  { m: "Nov 25", spend: 360, saved: 42 },
  { m: "Dec 25", spend: 340, saved: 46 },
  { m: "Jan 26", spend: 405, saved: 58 },
  { m: "Feb 26", spend: 380, saved: 55 },
  { m: "Mar 26", spend: 445, saved: 72 },
  { m: "Apr 26", spend: 470, saved: 88 },
  { m: "May 26", spend: 510, saved: 96 },
  { m: "Jun 26", spend: 495, saved: 102 },
  { m: "Jul 26", spend: 542, saved: 118 },
];

const categoryMix = [
  { c: "SaaS", v: 38 },
  { c: "Logistics", v: 22 },
  { c: "Hardware", v: 16 },
  { c: "Prof. Svc", v: 14 },
  { c: "Marketing", v: 10 },
];

const recentContracts = [
  { name: "Vendor_Agreement_Acme.pdf", vendor: "Acme Cloud", risk: "low", size: "2.4 MB", when: "2h ago" },
  { name: "Supplier_SLA_Kraft.pdf", vendor: "Kraft Logistics", risk: "high", size: "1.1 MB", when: "5h ago" },
  { name: "MSA_Northwind_2026.pdf", vendor: "Northwind", risk: "med", size: "3.8 MB", when: "Yesterday" },
  { name: "NDA_Globex_Q1.pdf", vendor: "Globex", risk: "low", size: "412 KB", when: "2d ago" },
  { name: "Renewal_Initech.pdf", vendor: "Initech", risk: "med", size: "1.9 MB", when: "3d ago" },
];

const activity = [
  { icon: CheckCircle2, tone: "text-[color:var(--success)]", text: "AI approved renewal for Northwind ($42K)", when: "12m" },
  { icon: AlertTriangle, tone: "text-[color:var(--warning)]", text: "Compliance flag on Kraft SLA — 2 clauses", when: "1h" },
  { icon: Bot, tone: "text-primary", text: "Copilot summarized 14 new invoices", when: "3h" },
  { icon: FileText, tone: "text-muted-foreground", text: "Legal reviewed Acme MSA", when: "6h" },
];

export function DashboardView({ onNavigate }: { onNavigate?: (k: "chat" | "contracts") => void }) {
  const [timeRange, setTimeRange] = useState<"1M" | "3M" | "12M" | "All">("12M");

  const getFilteredData = () => {
    switch (timeRange) {
      case "1M": return allSpendData.slice(-2);
      case "3M": return allSpendData.slice(-3);
      case "12M": return allSpendData.slice(-12);
      case "All": return allSpendData;
      default: return allSpendData.slice(-12);
    }
  };

  const chartData = getFilteredData();

  return (
    <div className="mx-auto max-w-[1500px] space-y-5">
      <div className="flex justify-end gap-3 mb-2">
        <Button onClick={() => window.print()} variant="outline" size="sm" className="h-8 gap-2 border-border/80 text-xs hover:border-primary/40 hover:bg-primary/5">
          <FileText className="h-3.5 w-3.5" /> Export PDF
        </Button>
        <Button 
          onClick={() => {
            const csvContent = "data:text/csv;charset=utf-8,Activity Details,Category,Status,Time\nNew contract uploaded,Contracting,Processing,12 mins ago\nAI Risk Alert,Risk Management,Critical,1 hour ago";
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", "dashboard_data.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          variant="outline" 
          size="sm" 
          className="h-8 gap-2 border-border/80 text-xs hover:border-primary/40 hover:bg-primary/5"
        >
          <FileText className="h-3.5 w-3.5" /> Export CSV
        </Button>
      </div>
      {/* KPI row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <KpiCard
          icon={DollarSign}
          label="Total Managed Spend"
          value="$4.2M"
          delta="+12.4%"
          trend="up"
          hint="vs. last month"
          accent="from-primary/20 to-transparent"
        />
        <KpiCard
          icon={Clock}
          label="Contract Cycle Time"
          value="14 days"
          delta="-3.1 days"
          trend="up"
          hint="faster than Q3 avg"
          accent="from-[color:var(--chart-3)]/20 to-transparent"
        />
        <KpiCard
          icon={Bot}
          label="AI Automation Rate"
          value="78%"
          delta="+6.2%"
          trend="up"
          hint="workflows fully automated"
          accent="from-[color:var(--chart-2)]/20 to-transparent"
        />
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-6">
        {/* Spend chart - large wide */}
        <div className="bento-card col-span-1 p-5 lg:col-span-4">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[15px] font-semibold">Spend Analytics</h3>
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-[10px] text-primary">
                  Live
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">Month-over-month procurement spend & AI-driven savings</p>
            </div>
            <div className="flex gap-1 rounded-md border border-border/70 bg-card/60 p-0.5 text-[11px]">
              {(["1M", "3M", "12M", "All"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeRange(t)}
                  className={cn(
                    "rounded px-2 py-1 transition-colors",
                    timeRange === t ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -18 }}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="saveGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                    color: "var(--foreground)",
                  }}
                  cursor={{ stroke: "var(--brand)", strokeOpacity: 0.4 }}
                />
                <Area type="monotone" dataKey="spend" stroke="var(--chart-1)" strokeWidth={2} fill="url(#spendGrad)" />
                <Area type="monotone" dataKey="saved" stroke="var(--chart-2)" strokeWidth={2} fill="url(#saveGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center gap-5 text-[11px] text-muted-foreground">
            <LegendDot color="var(--chart-1)" label="Spend (K$)" />
            <LegendDot color="var(--chart-2)" label="AI-negotiated savings" />
          </div>
        </div>

        {/* Quick actions */}
        <div className="bento-card col-span-1 flex flex-col p-5 lg:col-span-2">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="text-[15px] font-semibold">Quick Actions</h3>
          </div>
          <p className="text-xs text-muted-foreground">Launch agent workflows in one click</p>
          <div className="mt-4 grid gap-2">
            <Button
              className="group h-11 justify-between bg-gradient-to-r from-primary to-[var(--brand-glow)] text-primary-foreground shadow-[0_0_20px_-6px_var(--brand-glow)] hover:shadow-[0_0_28px_-4px_var(--brand-glow)]"
              onClick={() => onNavigate?.("chat")}
            >
              <span className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" /> Generate Risk Matrix
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              variant="outline"
              className="h-11 justify-between border-border/80 bg-card/60 hover:border-primary/40 hover:bg-primary/5"
              onClick={() => onNavigate?.("contracts")}
            >
              <span className="flex items-center gap-2">
                <Upload className="h-4 w-4" /> Upload New Contract
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-11 justify-between border-border/80 bg-card/60 hover:border-primary/40 hover:bg-primary/5"
              onClick={() => onNavigate?.("chat")}
            >
              <span className="flex items-center gap-2">
                <Bot className="h-4 w-4" /> Ask Copilot anything
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-auto rounded-lg border border-primary/25 bg-primary/5 p-3">
            <div className="flex items-center gap-2 text-[12px] font-medium text-primary">
              <Activity className="h-3.5 w-3.5" /> Agent status
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Ingesting 3 new PDFs · Indexing vendor policies · ERP sync healthy
            </p>
          </div>
        </div>

        {/* Recent contracts */}
        <div className="bento-card col-span-1 p-5 lg:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-semibold">Recent Contracts</h3>
              <p className="text-xs text-muted-foreground">AI risk classification updated in real time</p>
            </div>
            <Button variant="ghost" size="sm" className="text-[12px] text-muted-foreground hover:text-foreground">
              View all <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
          <ScrollArea className="h-[280px] pr-2">
            <ul className="space-y-1.5">
              {recentContracts.map((c) => (
                <li
                  key={c.name}
                  className="group flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-border/70 hover:bg-card/60"
                >
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border/70 bg-background/40">
                    <FileText className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium">{c.name}</div>
                    <div className="truncate text-[11px] text-muted-foreground">
                      {c.vendor} · {c.size} · {c.when}
                    </div>
                  </div>
                  <RiskBadge risk={c.risk as "low" | "med" | "high"} />
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>

        {/* Category mix */}
        <div className="bento-card col-span-1 p-5 lg:col-span-2">
          <div className="mb-3">
            <h3 className="text-[15px] font-semibold">Category Mix</h3>
            <p className="text-xs text-muted-foreground">Share of managed spend</p>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryMix} layout="vertical" margin={{ left: 10, right: 8, top: 0, bottom: 0 }}>
                <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="c"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={70}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                    color: "var(--foreground)",
                  }}
                  cursor={{ fill: "color-mix(in oklab, var(--brand) 8%, transparent)" }}
                />
                <Bar dataKey="v" radius={[0, 6, 6, 0]} fill="var(--chart-1)" barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity feed */}
        <div className="bento-card col-span-1 p-5">
          <h3 className="text-[15px] font-semibold">Agent Activity</h3>
          <p className="text-xs text-muted-foreground">Last 24 hours</p>
          <ul className="mt-3 space-y-3">
            {activity.map((a, i) => {
              const Icon = a.icon;
              return (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border/70 bg-card/60">
                    <Icon className={cn("h-3.5 w-3.5", a.tone)} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] leading-snug">{a.text}</p>
                    <span className="text-[10px] text-muted-foreground">{a.when} ago</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  trend,
  hint,
  accent,
}: {
  icon: typeof DollarSign;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  hint: string;
  accent: string;
}) {
  return (
    <div className={cn("bento-card group relative overflow-hidden p-5")}>
      <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70", accent)} />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <div className="grid h-8 w-8 place-items-center rounded-md border border-border/70 bg-background/50">
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <span>{label}</span>
          </div>
          <TrendPill delta={delta} trend={trend} />
        </div>
        <div className="mt-4 text-3xl font-bold tracking-tight">{value}</div>
        <div className="mt-1 text-[11px] text-muted-foreground">{hint}</div>
        <div className="mt-4 h-[6px] w-full overflow-hidden rounded-full bg-muted/60">
          <div className="h-full w-[68%] bg-gradient-to-r from-primary to-[var(--brand-glow)]" />
        </div>
      </div>
    </div>
  );
}

function TrendPill({ delta, trend }: { delta: string; trend: "up" | "down" }) {
  const isUp = trend === "up";
  const Icon = isUp ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-medium",
        isUp
          ? "border-[color:var(--success)]/30 bg-[color:var(--success)]/10 text-[color:var(--success)]"
          : "border-[color:var(--danger)]/30 bg-[color:var(--danger)]/10 text-[color:var(--danger)]",
      )}
    >
      <Icon className="h-3 w-3" />
      {delta}
    </span>
  );
}

function RiskBadge({ risk }: { risk: "low" | "med" | "high" }) {
  const map = {
    low: { label: "Low Risk", cls: "border-[color:var(--success)]/40 bg-[color:var(--success)]/10 text-[color:var(--success)]" },
    med: { label: "Medium", cls: "border-[color:var(--warning)]/40 bg-[color:var(--warning)]/10 text-[color:var(--warning)]" },
    high: { label: "High Risk", cls: "border-[color:var(--danger)]/40 bg-[color:var(--danger)]/10 text-[color:var(--danger)]" },
  }[risk];
  return (
    <Badge variant="outline" className={cn("shrink-0 text-[10.5px] font-medium", map.cls)}>
      {map.label}
    </Badge>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
