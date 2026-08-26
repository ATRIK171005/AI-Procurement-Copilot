import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  BarChart3,
  ClipboardList,
  Search,
  Settings,
  ChevronsUpDown,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  Command,
  Bell,
  Menu,
  X,
  Zap,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { DashboardView } from "@/components/procurement/dashboard-view";
import { ChatView } from "@/components/procurement/chat-view";
import { ContractsView } from "@/components/procurement/contracts-view";
import { AnalyticsView } from "@/components/procurement/analytics-view";
import { ReportsView } from "@/components/procurement/reports-view";

type NavKey = "dashboard" | "chat" | "contracts" | "analytics" | "reports" | "upgrade";

const NAV: { key: NavKey; label: string; icon: typeof LayoutDashboard; badge?: string }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "chat", label: "AI Agent Chat", icon: MessageSquare, badge: "New" },
  { key: "contracts", label: "Vendor Contracts", icon: FileText },
  { key: "analytics", label: "Spend Analytics", icon: BarChart3 },
  { key: "reports", label: "Reports", icon: ClipboardList },
];

export function ProcurementApp() {
  const [active, setActive] = useState<NavKey>("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  useEffect(() => {
    setMobileOpen(false);
  }, [active]);

  const view = useMemo<ReactNode>(() => {
    switch (active) {
      case "chat":
        return <ChatView />;
      case "contracts":
        return <ContractsView searchQuery={globalSearch} setSearchQuery={setGlobalSearch} />;
      case "analytics":
        return <AnalyticsView />;
      case "reports":
        return <ReportsView />;
      case "upgrade":
        return <UpgradeView />;
      default:
        return <DashboardView onNavigate={setActive} />;
    }
  }, [active, globalSearch]);

  return (
    <div className="dark ambient-grid min-h-screen text-foreground">
      <div className="flex min-h-screen w-full">
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
        <Sidebar
          active={active}
          onSelect={setActive}
          collapsed={collapsed}
          onToggle={() => setCollapsed((v) => !v)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopHeader 
            active={active} 
            onOpenMobile={() => setMobileOpen(true)}
            globalSearch={globalSearch}
            setGlobalSearch={setGlobalSearch}
            setActive={setActive}
          />
          <main className="min-w-0 flex-1 overflow-x-hidden px-4 pb-12 pt-6 sm:px-6 lg:px-10">
            <div key={active} className="fade-rise">{view}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

function Sidebar({
  active,
  onSelect,
  collapsed,
  onToggle,
  mobileOpen,
  onCloseMobile,
}: {
  active: NavKey;
  onSelect: (k: NavKey) => void;
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex h-screen w-[268px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar/95 backdrop-blur-xl transition-transform duration-300",
        "lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 lg:bg-sidebar/70 lg:transition-[width]",
        mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full",
        collapsed ? "lg:w-[76px]" : "lg:w-[264px]",
      )}
    >
      <button
        onClick={onCloseMobile}
        aria-label="Close navigation"
        className="absolute right-2 top-3 grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground lg:hidden"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Workspace switcher */}
      <div className="flex items-center gap-3 border-b border-sidebar-border px-4 py-4">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-border/50 bg-white">
          <img src="/maersk-logo.png" alt="Maersk Logo" className="h-full w-full object-cover" />
        </div>
        {!collapsed && (
          <button className="group flex min-w-0 flex-1 items-center justify-between rounded-md px-1 py-1 text-left hover:bg-sidebar-accent transition-colors">
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold">Maersk</div>
              <div className="truncate text-[11px] text-muted-foreground">Procurement Workspace</div>
            </div>
            <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {!collapsed && (
          <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Workspace
          </div>
        )}
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onSelect(item.key)}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-all",
                isActive
                  ? "bg-gradient-to-r from-primary/15 to-transparent text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--brand)_35%,transparent)]"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
              )}
              title={collapsed ? item.label : undefined}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-r bg-primary shadow-[0_0_10px_var(--brand-glow)]" />
              )}
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                )}
              />
              {!collapsed && (
                <>
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <Badge
                      variant="outline"
                      className="ml-auto border-primary/40 bg-primary/10 text-[10px] text-primary"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer / usage */}
      <div className="border-t border-sidebar-border p-3">
        {!collapsed ? (
          <div className="rounded-lg border border-border/60 bg-card/60 p-3">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>AI Credits</span>
              <span className="text-foreground">72%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[72%] bg-gradient-to-r from-primary to-[var(--brand-glow)]" />
            </div>
            <Button onClick={() => onSelect('upgrade')} size="sm" className="mt-3 h-7 w-full text-[11px]">
              Upgrade plan
            </Button>
          </div>
        ) : null}
        <button
          onClick={onToggle}
          className="mt-3 hidden w-full items-center justify-center gap-2 rounded-md py-1.5 text-xs text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground lg:flex"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>

      </div>
    </aside>
  );
}

const TITLES: Record<NavKey, { title: string; sub: string }> = {
  dashboard: { title: "Dashboard", sub: "Live overview of procurement operations" },
  chat: { title: "AI Agent Chat", sub: "Query contracts, ERP data, and vendor policies" },
  contracts: { title: "Vendor Contracts", sub: "All uploaded agreements & AI risk analysis" },
  analytics: { title: "Spend Analytics", sub: "Category, vendor, and cycle-time insights" },
  reports: { title: "Reports", sub: "Automated risk & compliance reporting" },
  upgrade: { title: "Upgrade Plan", sub: "Choose the right tier for your team" },
};

function TopHeader({ 
  active, 
  onOpenMobile,
  globalSearch,
  setGlobalSearch,
  setActive
}: { 
  active: NavKey; 
  onOpenMobile: () => void;
  globalSearch: string;
  setGlobalSearch: (v: string) => void;
  setActive: (v: NavKey) => void;
}) {
  const meta = TITLES[active];
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/75 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobile}
          aria-label="Open navigation"
          className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-[16px] font-semibold leading-tight tracking-tight">{meta.title}</h1>
          <p className="truncate text-[11.5px] text-muted-foreground">{meta.sub}</p>
        </div>


        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div className="relative hidden xl:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search contracts, vendors, PO#..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="h-9 w-[300px] rounded-lg border-border/70 bg-card/60 pl-9 pr-16 text-[13px] placeholder:text-muted-foreground/70 focus-visible:ring-primary/40"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setActive("contracts");
                }
              }}
            />
            <kbd className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded border border-border/70 bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              <Command className="h-2.5 w-2.5" /> K
            </kbd>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Search"
            className="h-9 w-9 text-muted-foreground hover:text-foreground xl:hidden"
            onClick={() => setActive("contracts")}
          >
            <Search className="h-4 w-4" />
          </Button>
          <div className="relative">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Notifications"
                  className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--brand-glow)]" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-card/95 backdrop-blur-md border-border/70">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/70" />
                <DropdownMenuItem className="text-xs cursor-pointer focus:bg-primary/10" onClick={() => setActive("contracts")}>Contract X expiring in 12 days</DropdownMenuItem>
                <DropdownMenuItem className="text-xs cursor-pointer focus:bg-primary/10" onClick={() => setActive("contracts")}>New vendor profile generated</DropdownMenuItem>
                <DropdownMenuItem className="text-xs cursor-pointer focus:bg-primary/10" onClick={() => setActive("analytics")}>Compliance flag on Kraft SLA</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Settings"
                className="hidden h-9 w-9 text-muted-foreground hover:text-foreground sm:inline-flex"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-card/95 backdrop-blur-md border-border/70">
              <DropdownMenuLabel>Settings</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/70" />
              <DropdownMenuItem className="cursor-pointer focus:bg-primary/10" onClick={() => toast.info("General Settings")}>General</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer focus:bg-primary/10" onClick={() => toast.info("Billing Settings")}>Billing</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer focus:bg-primary/10" onClick={() => toast.info("Team Members")}>Team Members</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer focus:bg-primary/10" onClick={() => toast.info("Security Settings")}>Security</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-9 w-9 border border-border/70 cursor-pointer hover:opacity-80 transition-opacity">
                <AvatarFallback className="bg-gradient-to-br from-primary/30 to-[var(--brand-glow)]/30 text-[12px] font-semibold">
                  MK
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-card/95 backdrop-blur-md border-border/70">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/70" />
              <DropdownMenuItem className="cursor-pointer focus:bg-primary/10" onClick={() => toast.info("Opening Profile settings...")}>Profile</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer focus:bg-primary/10" onClick={() => toast.info("Opening Preferences...")}>Preferences</DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/70" />
              <DropdownMenuItem className="cursor-pointer text-[color:var(--danger)] focus:bg-[color:var(--danger)]/10 focus:text-[color:var(--danger)]" onClick={() => {
                toast("Logging out of Maersk Procurement Workspace...");
                setTimeout(() => navigate({ to: "/" }), 800);
              }}>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

function UpgradeView() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div className="mb-14 text-center">
        <Badge variant="outline" className="mb-6 border-primary/30 bg-primary/10 px-4 py-1 text-primary">
          <Zap className="mr-2 h-4 w-4" /> Pricing Plans
        </Badge>
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Supercharge your Procurement</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Unlock unlimited AI processing, advanced legal analytics, and seamless ERP integrations.
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        {/* Starter Plan */}
        <div className="bento-card relative rounded-2xl border border-border/60 bg-card/40 p-8 flex flex-col shadow-sm transition-all hover:border-border/80 hover:shadow-md">
          <h3 className="text-2xl font-bold">Starter</h3>
          <p className="mt-2 text-sm text-muted-foreground min-h-[40px]">Perfect for evaluating the AI capabilities.</p>
          <div className="mt-6 flex items-baseline gap-1">
            <span className="text-5xl font-extrabold">$0</span>
            <span className="text-sm font-semibold text-muted-foreground">/mo</span>
          </div>
          <ul className="mt-8 space-y-4 flex-1">
            {['50 contract uploads/mo', 'Basic RAG querying', 'Standard AI risk scoring', 'Community support'].map(feature => (
              <li key={feature} className="flex items-start gap-3">
                <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-muted-foreground/60" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
          <Button variant="outline" className="mt-10 w-full font-medium border-border/60" disabled>
            Current Plan
          </Button>
        </div>
        
        {/* Pro Plan */}
        <div className="bento-card relative rounded-2xl border-2 border-primary bg-card/80 p-8 flex flex-col shadow-xl shadow-primary/10 transition-all scale-105 z-10">
          <div className="absolute -top-3 left-0 right-0 mx-auto w-fit rounded-full bg-gradient-to-r from-primary to-[var(--brand-glow)] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
            Most Popular
          </div>
          <h3 className="text-2xl font-bold">Professional</h3>
          <p className="mt-2 text-sm text-muted-foreground min-h-[40px]">For dedicated procurement teams.</p>
          <div className="mt-6 flex items-baseline gap-1">
            <span className="text-5xl font-extrabold">$149</span>
            <span className="text-sm font-semibold text-muted-foreground">/user/mo</span>
          </div>
          <ul className="mt-8 space-y-4 flex-1">
            {['Unlimited contract uploads', 'Advanced legal clause extraction', 'Custom vendor risk models', 'Slack & Teams integration', 'Priority email support'].map(feature => (
              <li key={feature} className="flex items-start gap-3">
                <div className="rounded-full bg-primary/20 p-1 shrink-0">
                  <Sparkles className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm font-medium">{feature}</span>
              </li>
            ))}
          </ul>
          <Button className="mt-10 w-full bg-gradient-to-r from-primary to-[var(--brand-glow)] font-bold text-primary-foreground shadow-[0_0_20px_-6px_var(--brand-glow)] hover:opacity-90">
            Upgrade to Pro
          </Button>
        </div>

        {/* Enterprise Plan */}
        <div className="bento-card relative rounded-2xl border border-border/60 bg-card/40 p-8 flex flex-col shadow-sm transition-all hover:border-border/80 hover:shadow-md">
          <h3 className="text-2xl font-bold">Enterprise</h3>
          <p className="mt-2 text-sm text-muted-foreground min-h-[40px]">Custom models and on-premise deployment.</p>
          <div className="mt-6 flex items-baseline gap-1">
            <span className="text-5xl font-extrabold">Custom</span>
          </div>
          <ul className="mt-8 space-y-4 flex-1">
            {['Fine-tuned open-source LLMs', 'SAP & Oracle ERP integration', 'On-premise / VPC deployment', 'Dedicated account manager', 'SLA & 24/7 phone support'].map(feature => (
              <li key={feature} className="flex items-start gap-3">
                <div className="rounded-full bg-border p-1 shrink-0">
                  <Zap className="h-3 w-3 text-foreground" />
                </div>
                <span className="text-sm text-foreground">{feature}</span>
              </li>
            ))}
          </ul>
          <Button variant="outline" className="mt-10 w-full font-medium hover:bg-muted">
            Contact Sales
          </Button>
        </div>
      </div>
    </div>
  );
}
