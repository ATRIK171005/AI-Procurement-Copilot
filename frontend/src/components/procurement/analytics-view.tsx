import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const spend = [
  { m: "Feb", saas: 120, logistics: 80, hw: 40 },
  { m: "Mar", saas: 140, logistics: 90, hw: 55 },
  { m: "Apr", saas: 132, logistics: 105, hw: 48 },
  { m: "May", saas: 160, logistics: 118, hw: 62 },
  { m: "Jun", saas: 175, logistics: 122, hw: 58 },
  { m: "Jul", saas: 190, logistics: 138, hw: 66 },
  { m: "Aug", saas: 205, logistics: 132, hw: 72 },
  { m: "Sep", saas: 225, logistics: 148, hw: 78 },
  { m: "Oct", saas: 240, logistics: 160, hw: 82 },
  { m: "Nov", saas: 260, logistics: 172, hw: 88 },
  { m: "Dec", saas: 275, logistics: 168, hw: 92 },
  { m: "Jan", saas: 298, logistics: 182, hw: 96 },
];

const cycle = [
  { m: "Feb", d: 22 },
  { m: "Mar", d: 21 },
  { m: "Apr", d: 20 },
  { m: "May", d: 18 },
  { m: "Jun", d: 19 },
  { m: "Jul", d: 17 },
  { m: "Aug", d: 16 },
  { m: "Sep", d: 15 },
  { m: "Oct", d: 15 },
  { m: "Nov", d: 14 },
  { m: "Dec", d: 14 },
  { m: "Jan", d: 14 },
];

const topVendors = [
  { v: "Northwind", s: 612 },
  { v: "Acme Cloud", s: 420 },
  { v: "Kraft Log.", s: 382 },
  { v: "Wayne Ent.", s: 205 },
  { v: "Initech", s: 96 },
];

export function AnalyticsView() {
  return (
    <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-4 lg:grid-cols-6">
      <div className="bento-card col-span-1 p-5 lg:col-span-4">
        <h3 className="text-[15px] font-semibold">Spend by Category</h3>
        <p className="text-xs text-muted-foreground">Stacked monthly spend across the last 12 months</p>
        <div className="mt-3 h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={spend} margin={{ left: -18, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                cursor={{ fill: "color-mix(in oklab, var(--brand) 8%, transparent)" }}
              />
              <Bar dataKey="saas" stackId="a" fill="var(--chart-1)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="logistics" stackId="a" fill="var(--chart-2)" />
              <Bar dataKey="hw" stackId="a" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bento-card col-span-1 p-5 lg:col-span-2">
        <h3 className="text-[15px] font-semibold">Cycle Time</h3>
        <p className="text-xs text-muted-foreground">Avg days to contract close</p>
        <div className="mt-3 h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cycle} margin={{ left: -18, right: 8 }}>
              <defs>
                <linearGradient id="cy" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="d" stroke="var(--chart-1)" strokeWidth={2} fill="url(#cy)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bento-card col-span-1 p-5 lg:col-span-3">
        <h3 className="text-[15px] font-semibold">Top Vendors by Spend</h3>
        <p className="text-xs text-muted-foreground">TTM in $K</p>
        <div className="mt-3 h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topVendors} layout="vertical" margin={{ left: 0, right: 12 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="v" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} width={90} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="s" fill="var(--chart-1)" radius={[0, 6, 6, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bento-card col-span-1 p-5 lg:col-span-3">
        <h3 className="text-[15px] font-semibold">Savings Trend</h3>
        <p className="text-xs text-muted-foreground">AI-negotiated savings realized</p>
        <div className="mt-3 h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cycle.map((c, i) => ({ m: c.m, s: 20 + i * 8 + (i % 2 === 0 ? 4 : -2) }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="s" stroke="var(--chart-2)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
