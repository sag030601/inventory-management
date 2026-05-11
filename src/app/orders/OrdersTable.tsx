"use client";

import { useMemo, useState } from "react";
import type { OrderRow } from "@/data/dummy";
import { formatOrderLinesPreview } from "@/data/dummy";

function statusStyle(s: OrderRow["status"]) {
  switch (s) {
    case "Delivered":
      return "bg-emerald-100 text-emerald-800";
    case "Shipped":
      return "bg-sky-100 text-sky-800";
    case "Processing":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

function formatMoney(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function OrdersTable({ rows }: { rows: OrderRow[] }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("");

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (status && r.status !== status) return false;
      if (!t) return true;
      return (
        r.number.toLowerCase().includes(t) ||
        r.customer.toLowerCase().includes(t) ||
        r.id.toLowerCase().includes(t) ||
        r.lines.some((l) => l.sku.toLowerCase().includes(t))
      );
    });
  }, [rows, q, status]);

  const totals = useMemo(() => {
    const sub = filtered.reduce((s, r) => s + r.subtotal, 0);
    const cog = filtered.reduce((s, r) => s + r.cogs, 0);
    return { sub, margin: sub - cog };
  }, [filtered]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search order #, customer, SKU…"
          className="min-w-[200px] flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700"
        >
          <option value="">All statuses</option>
          <option value="Delivered">Delivered</option>
          <option value="Shipped">Shipped</option>
          <option value="Processing">Processing</option>
          <option value="Awaiting payment">Awaiting payment</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Placed</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Ship to</th>
                <th className="px-4 py-3">Lines</th>
                <th className="px-4 py-3 text-right">Subtotal</th>
                <th className="px-4 py-3 text-right">Gross margin</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => {
                const gm = r.subtotal - r.cogs;
                const gmPct = r.subtotal > 0 ? (gm / r.subtotal) * 100 : 0;
                return (
                  <tr key={r.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-slate-900">{r.number}</td>
                    <td className="px-4 py-3 text-slate-600">{r.placedAt}</td>
                    <td className="max-w-[200px] truncate px-4 py-3 font-medium text-slate-900" title={r.customer}>
                      {r.customer}
                    </td>
                    <td className="px-4 py-3 text-slate-500">{r.shipTo}</td>
                    <td className="max-w-xs px-4 py-3 text-xs text-slate-600" title={formatOrderLinesPreview(r, 12)}>
                      <span className="line-clamp-2">{formatOrderLinesPreview(r, 3)}</span>
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-slate-900">{formatMoney(r.subtotal)}</td>
                    <td className="px-4 py-3 text-right text-slate-700">
                      {formatMoney(gm)}
                      <span className="ml-1 text-xs text-slate-400">({gmPct.toFixed(0)}%)</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusStyle(r.status)}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t border-slate-200 bg-slate-50 font-medium">
              <tr>
                <td colSpan={5} className="px-4 py-3 text-slate-600">
                  {filtered.length} order{filtered.length === 1 ? "" : "s"} shown
                </td>
                <td className="px-4 py-3 text-right text-slate-900">{formatMoney(totals.sub)}</td>
                <td className="px-4 py-3 text-right text-emerald-800">{formatMoney(totals.margin)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
