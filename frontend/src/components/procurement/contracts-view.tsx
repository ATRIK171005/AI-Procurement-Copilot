import { FileText, Upload, Search, Filter } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const contracts = [
  { name: "Vendor_Agreement_Acme.pdf", vendor: "Acme Cloud", type: "MSA", expiry: "Mar 12, 2027", risk: "low", value: "$420K" },
  { name: "Supplier_SLA_Kraft.pdf", vendor: "Kraft Logistics", type: "SLA", expiry: "Jan 30, 2026", risk: "high", value: "$382K" },
  { name: "MSA_Northwind_2026.pdf", vendor: "Northwind", type: "MSA", expiry: "Dec 01, 2026", risk: "med", value: "$612K" },
  { name: "NDA_Globex_Q1.pdf", vendor: "Globex", type: "NDA", expiry: "—", risk: "low", value: "—" },
  { name: "Renewal_Initech.pdf", vendor: "Initech", type: "Renewal", expiry: "Aug 22, 2026", risk: "med", value: "$96K" },
  { name: "DPA_Umbrella.pdf", vendor: "Umbrella Systems", type: "DPA", expiry: "Feb 14, 2027", risk: "low", value: "$0" },
  { name: "SOW_Wayne_Q4.pdf", vendor: "Wayne Enterprises", type: "SOW", expiry: "Nov 30, 2026", risk: "med", value: "$205K" },
];

export function ContractsView({
  searchQuery = "",
  setSearchQuery = () => {},
}: {
  searchQuery?: string;
  setSearchQuery?: (val: string) => void;
}) {
  const filteredContracts = contracts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.vendor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-[1500px] space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search contracts, vendors..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 rounded-lg border-border/70 bg-card/60 pl-9" 
          />
        </div>
        <Button variant="outline" className="h-10 gap-2 border-border/70 bg-card/60">
          <Filter className="h-4 w-4" /> Filters
        </Button>
        <Button className="h-10 gap-2 bg-gradient-to-r from-primary to-[var(--brand-glow)] text-primary-foreground shadow-[0_0_20px_-6px_var(--brand-glow)]">
          <Upload className="h-4 w-4" /> Upload Contract
        </Button>
      </div>

      <div className="bento-card overflow-hidden">
        <div className="grid grid-cols-[minmax(240px,2fr)_1fr_1fr_1fr_1fr_100px] gap-4 border-b border-border/70 px-5 py-3 text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
          <div>Contract</div>
          <div>Vendor</div>
          <div>Type</div>
          <div>Expiry</div>
          <div>Value</div>
          <div className="text-right">Risk</div>
        </div>
        {filteredContracts.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-muted-foreground">No contracts found matching "{searchQuery}"</div>
        ) : (
          filteredContracts.map((c) => (
            <div
              key={c.name}
              className="group grid grid-cols-[minmax(240px,2fr)_1fr_1fr_1fr_1fr_100px] items-center gap-4 border-b border-border/50 px-5 py-3 text-[13px] transition-colors last:border-b-0 hover:bg-card/60"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-border/70 bg-background/40">
                  <FileText className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </div>
                <span className="truncate font-medium">{c.name}</span>
              </div>
              <div className="truncate text-muted-foreground">{c.vendor}</div>
              <div>
                <Badge variant="outline" className="border-border/70 bg-background/40 text-[10.5px] text-muted-foreground">
                  {c.type}
                </Badge>
              </div>
              <div className="text-muted-foreground">{c.expiry}</div>
              <div className="font-mono text-[12.5px]">{c.value}</div>
              <div className="text-right">
                <RiskBadge risk={c.risk as "low" | "med" | "high"} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function RiskBadge({ risk }: { risk: "low" | "med" | "high" }) {
  const map = {
    low: { label: "Low", cls: "border-[color:var(--success)]/40 bg-[color:var(--success)]/10 text-[color:var(--success)]" },
    med: { label: "Medium", cls: "border-[color:var(--warning)]/40 bg-[color:var(--warning)]/10 text-[color:var(--warning)]" },
    high: { label: "High", cls: "border-[color:var(--danger)]/40 bg-[color:var(--danger)]/10 text-[color:var(--danger)]" },
  }[risk];
  return (
    <Badge variant="outline" className={cn("text-[10.5px] font-medium", map.cls)}>
      {map.label}
    </Badge>
  );
}
