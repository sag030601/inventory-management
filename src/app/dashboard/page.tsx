import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { IconBox } from "@/components/icons";
import {
  expiryRisk,
  insightActions,
  kpiMetrics,
  marginTrend,
  marginTrendAverage,
  salesDistribution,
  stockToSales,
  topMovingItems,
  topRevenueProducts,
  weeklyFinancials,
} from "@/data/dummy";

function BarChartFinancial() {
  const max = Math.max(...weeklyFinancials.flatMap((w) => [w.revenue, w.cogs]), 1);
  return (
    <div className="flex h-52 items-end gap-2 pt-4">
      {weeklyFinancials.map((w) => (
        <div key={w.week} className="flex flex-1 flex-col items-center gap-1">
          <div className="flex w-full flex-1 items-end justify-center gap-0.5">
            <div
              className="w-[42%] rounded-t bg-sky-500"
              style={{ height: `${(w.revenue / max) * 100}%`, minHeight: "4px" }}
              title={`Revenue $${w.revenue}k`}
            />
            <div
              className="w-[42%] rounded-t bg-rose-400"
              style={{ height: `${(w.cogs / max) * 100}%`, minHeight: "4px" }}
              title={`COGS $${w.cogs}k`}
            />
          </div>
          <span className="text-[10px] font-medium text-slate-500">{w.week}</span>
        </div>
      ))}
    </div>
  );
}

function HorizontalPctBar({ items, valueKey }: { items: { name: string; pct?: number; units?: number; revenue?: number }[]; valueKey: "pct" | "units" | "revenue" }) {
  const max = Math.max(
    ...items.map((i) => (valueKey === "pct" ? i.pct! : valueKey === "units" ? i.units! : i.revenue!)),
    1,
  );
  return (
    <ul className="space-y-3">
      {items.map((row) => {
        const v = valueKey === "pct" ? row.pct! : valueKey === "units" ? row.units! : row.revenue!;
        const label = valueKey === "revenue" ? `$${row.revenue}k` : valueKey === "units" ? `${row.units}` : `${row.pct}%`;
        return (
          <li key={row.name}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="truncate font-medium text-slate-700">{row.name}</span>
              <span className="shrink-0 text-slate-500">{label}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-sky-500" style={{ width: `${(v / max) * 100}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function MarginBars() {
  const max = 35;
  const min = 15;
  const span = max - min;
  return (
    <div className="flex h-44 items-end gap-1 border-b border-slate-200 pb-0 pt-4">
      {marginTrend.map((m) => (
        <div key={m.w} className="flex flex-1 flex-col items-center gap-1">
          <div
            className="w-full max-w-[28px] rounded-t bg-emerald-400"
            style={{ height: `${((m.pct - min) / span) * 100}%`, minHeight: "8%" }}
          />
          <span className="text-[10px] text-slate-500">{m.w}</span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AdminShell activeNav="/dashboard">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Overview analytics</h1>
            <p className="text-sm text-slate-500">Real-time insights for inventory and sales performance.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <IconBox name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search records..."
                className="w-48 rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-sky-500 focus:ring-2 lg:w-56"
              />
            </div>
            <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
            <button
              type="button"
              className="relative rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              aria-label="Notifications"
            >
              <IconBox name="bell" className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                3
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-6 p-6">
        <section className="rounded-xl border border-sky-100 bg-sky-50/80 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Performance analysis &amp; actions</h2>
          <p className="mt-2 text-sm text-slate-600">
            Insights below are generated from the same synthetic order feed as the Orders screen (rolling 8-week
            financials, 30-day velocity for rankings, and live inventory thresholds). Numbers update if you change the
            catalog or order generator in code.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {insightActions.map((text) => (
              <div key={text.slice(0, 24)} className="rounded-lg border border-sky-100 bg-white p-4 text-sm text-slate-700 shadow-sm">
                {text}
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpiMetrics.map((k) => (
            <div key={k.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">{k.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">{k.value}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    k.deltaPositive === true
                      ? "bg-emerald-100 text-emerald-800"
                      : k.deltaPositive === false
                        ? "bg-rose-100 text-rose-800"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {k.delta}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">{k.sub}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Financial performance</h3>
            <p className="text-xs text-slate-500">Revenue vs COGS by week ($ thousands, from synthetic orders)</p>
            <div className="mt-2 flex gap-4 text-xs">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded bg-sky-500" /> Revenue
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded bg-rose-400" /> COGS
              </span>
            </div>
            <BarChartFinancial />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Expiry risk analysis</h3>
            <p className="text-xs text-slate-500">Items approaching shelf-life limits</p>
            <ul className="mt-4 space-y-4">
              {expiryRisk.map((e) => (
                <li key={e.label} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 last:border-0">
                  <div>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                        e.tone === "red"
                          ? "bg-rose-100 text-rose-800"
                          : e.tone === "amber"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {e.label}
                    </span>
                    <p className="mt-1 text-sm text-slate-700">
                      {e.count} items{e.value ? ` · Value at risk ${e.value}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Sales distribution</h3>
            <p className="text-xs text-slate-500">Revenue breakdown by category</p>
            <div className="mt-4">
              <HorizontalPctBar items={salesDistribution} valueKey="pct" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Top moving items</h3>
            <p className="text-xs text-slate-500">Highest volume by units sold</p>
            <div className="mt-4">
              <HorizontalPctBar items={topMovingItems} valueKey="units" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Top revenue products</h3>
            <p className="text-xs text-slate-500">Highest grossing items ($ thousands)</p>
            <div className="mt-4">
              <HorizontalPctBar items={topRevenueProducts} valueKey="revenue" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">Profit margin trends</h3>
                <p className="text-xs text-slate-500">Gross margin % over 8 weeks</p>
              </div>
              <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                {marginTrendAverage}% avg
              </span>
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-slate-400">
              <span>15%</span>
              <span>35%</span>
            </div>
            <MarginBars />
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Stock-to-sales ratio</h3>
          <p className="text-xs text-slate-500">30-day sales vs current inventory (indexed)</p>
          <div className="mt-6 space-y-5">
            {stockToSales.map((row) => (
              <div key={row.cat}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium text-slate-800">{row.cat}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      row.tag === "HEALTHY"
                        ? "bg-emerald-100 text-emerald-800"
                        : row.tag === "OVERSTOCKED"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {row.tag}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-24">Units sold</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-sky-500" style={{ width: `${row.sold}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-24">Stock</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-slate-400" style={{ width: `${row.stock}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="text-center text-xs text-slate-400">
          <Link href="/inventory" className="text-sky-600 hover:underline">
            Go to inventory
          </Link>
          {" · "}
          <Link href="/orders" className="text-sky-600 hover:underline">
            Orders
          </Link>
          {" · "}
          <Link href="/" className="text-sky-600 hover:underline">
            Storefront
          </Link>
        </p>
      </main>
    </AdminShell>
  );
}
