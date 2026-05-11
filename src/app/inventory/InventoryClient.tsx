"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { IconBox } from "@/components/icons";
import type { InventoryItem, StockStatus } from "@/data/dummy";

function statusStyles(status: StockStatus) {
  switch (status) {
    case "In Stock":
      return "bg-emerald-100 text-emerald-800";
    case "Low Stock":
      return "bg-amber-100 text-amber-800";
    case "Critical":
      return "bg-rose-100 text-rose-800";
    case "Out of Stock":
      return "bg-slate-200 text-slate-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export function InventoryClient({ items }: { items: InventoryItem[] }) {
  const [q, setQ] = useState("");
  const [onlyLow, setOnlyLow] = useState(false);

  const filtered = useMemo(() => {
    return items.filter((it) => {
      const qq = q.toLowerCase();
      const match =
        !q.trim() ||
        it.name.toLowerCase().includes(qq) ||
        it.id.toLowerCase().includes(qq) ||
        it.sku.toLowerCase().includes(qq);
      const low = onlyLow ? it.status === "Low Stock" || it.status === "Critical" : true;
      return match && low;
    });
  }, [items, q, onlyLow]);

  return (
    <>
      <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative min-w-[200px] flex-1">
          <IconBox name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by item name or ID..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-sky-500 focus:ring-2"
          />
        </div>
        <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700">
          <option>Category</option>
          {Array.from(new Set(items.map((i) => i.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700">
          <option>Status</option>
          <option>In Stock</option>
          <option>Low Stock</option>
          <option>Critical</option>
          <option>Out of Stock</option>
        </select>
        <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={onlyLow}
            onChange={(e) => setOnlyLow(e.target.checked)}
            className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
          Alerts only
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((it) => (
          <article
            key={it.id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div className="relative aspect-[4/3] bg-slate-100">
              <Image src={it.image} alt={it.name} fill className="object-cover" sizes="280px" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-slate-500">{it.id}</span>
                  <span className="mt-0.5 block text-[10px] font-mono text-slate-400">{it.sku}</span>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusStyles(it.status)}`}>
                  {it.status}
                </span>
              </div>
              <h3 className="mt-2 font-semibold text-slate-900">{it.name}</h3>
              <p className="text-xs text-slate-500">{it.category}</p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Stock</p>
                  <p className="text-2xl font-bold text-slate-900">{it.stock.toLocaleString()}</p>
                </div>
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" aria-label={`Select ${it.name}`} />
              </div>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-200 bg-white py-12 text-center text-sm text-slate-500">
          No items match your filters.{" "}
          <button type="button" className="text-sky-600 underline" onClick={() => { setQ(""); setOnlyLow(false); }}>
            Reset
          </button>
        </p>
      )}
      <p className="text-center text-xs text-slate-400">
        <Link href="/inventory/new" className="font-medium text-sky-600 hover:underline">
          Add new product
        </Link>
      </p>
    </>
  );
}
