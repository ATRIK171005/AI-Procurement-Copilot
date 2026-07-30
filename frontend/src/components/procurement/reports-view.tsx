import { Download, FileDown, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const rows = [
  { vendor: "Acme Cloud", expiry: "Mar 12, 2027", score: 94, risk: "low", region: "US-East", spend: "$420K" },
  { vendor: "Kraft Logistics", expiry: "Jan 30, 2026", score: 62, risk: "high", region: "EU", spend: "$382K" },
  { vendor: "Northwind", expiry: "Dec 01, 2026", score: 81, risk: "med", region: "US-West", spend: "$612K" },
  { vendor: "Globex", expiry: "—", score: 88, risk: "low", region: "APAC", spend: "—" },
  { vendor: "Initech", expiry: "Aug 22, 2026", score: 74, risk: "med", region: "US-Central", spend: "$96K" },
  { vendor: "Umbrella Systems", expiry: "Feb 14, 2027", score: 91, risk: "low", region: "EU", spend: "$142K" },
  { vendor: "Wayne Enterprises", expiry: "Nov 30, 2026", score: 79, risk: "med", region: "US-East", spend: "$205K" },
  { vendor: "Soylent Corp", expiry: "Apr 09, 2026", score: 58, risk: "high", region: "LATAM", spend: "$68K" },
];

export function ReportsView() {
  const exportCSV = () => {
    const headers = ["Vendor,Contract Expiry,Region,Spend (TTM),Compliance Score,Risk Level"];
    const csvData = rows.map(r => `"${r.vendor}","${r.expiry}","${r.region}","${r.spend}",${r.score},${r.risk}`);
    const blob = new Blob([[...headers, ...csvData].join("\n")], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "risk_analysis_report.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportPDF = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-primary" />
            <h2 className="text-[16px] font-semibold">Risk Analysis Matrix</h2>
            <Badge variant="outline" className="border-primary/40 bg-primary/10 text-[10px] text-primary">
              Auto-generated
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Composite view of vendor compliance, contract expiry, and supply-chain risk
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportCSV} variant="outline" className="h-9 gap-2 border-border/70 bg-card/60">
            <FileDown className="h-4 w-4" /> Export CSV
          </Button>
          <Button onClick={exportPDF} className="h-9 gap-2 bg-gradient-to-r from-primary to-[var(--brand-glow)] text-primary-foreground shadow-[0_0_20px_-6px_var(--brand-glow)]">
            <Download className="h-4 w-4" /> Export PDF
          </Button>
        </div>
      </div>

      <div className="bento-card overflow-hidden">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr_120px] gap-4 border-b border-border/70 px-5 py-3 text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
          <div>Vendor</div>
          <div>Contract Expiry</div>
          <div>Region</div>
          <div>Spend (TTM)</div>
          <div>Compliance Score</div>
          <div className="text-right">Risk Level</div>
        </div>
        {rows.map((r) => (
          <div
            key={r.vendor}
            className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr_120px] items-center gap-4 border-b border-border/50 px-5 py-3.5 text-[13px] transition-colors last:border-b-0 hover:bg-card/60"
          >
            <div className="font-medium">{r.vendor}</div>
            <div className="text-muted-foreground">{r.expiry}</div>
            <div className="text-muted-foreground">{r.region}</div>
            <div className="font-mono text-[12.5px]">{r.spend}</div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full",
                    r.score >= 85
                      ? "bg-[color:var(--success)]"
                      : r.score >= 70
                        ? "bg-[color:var(--warning)]"
                        : "bg-[color:var(--danger)]",
                  )}
                  style={{ width: `${r.score}%` }}
                />
              </div>
              <span className="w-8 text-right font-mono text-[12px] text-muted-foreground">{r.score}</span>
            </div>
            <div className="text-right">
              <RiskPill risk={r.risk as "low" | "med" | "high"} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskPill({ risk }: { risk: "low" | "med" | "high" }) {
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
