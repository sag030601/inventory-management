"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { IconBox } from "@/components/icons";
import type { StockStatus } from "@/data/dummy";
import { brands as brandList, catalogProducts, categories as categoryList } from "@/data/dummy";

function stockColor(s: StockStatus) {
  if (s === "In Stock") return "text-emerald-600";
  if (s === "Low Stock") return "text-amber-600";
  if (s === "Critical") return "text-rose-700";
  if (s === "Out of Stock") return "text-rose-600";
  return "text-slate-600";
}

export function CatalogClient() {
  const [cat, setCat] = useState<string[]>([]);
  const [avail, setAvail] = useState<string[]>([]);
  const [brandF, setBrandF] = useState<string[]>([]);
  const [minP, setMinP] = useState("");
  const [maxP, setMaxP] = useState("");

  const filtered = useMemo(() => {
    const min = parseFloat(minP);
    const max = parseFloat(maxP);
    return catalogProducts.filter((p) => {
      if (cat.length && !cat.includes(p.category)) return false;
      if (brandF.length && !brandF.includes(p.brand)) return false;
      if (avail.length) {
        const ok =
          (avail.includes("In Stock") && p.stockStatus === "In Stock") ||
          (avail.includes("Low Stock") && p.stockStatus === "Low Stock") ||
          (avail.includes("Critical") && p.stockStatus === "Critical") ||
          (avail.includes("Out of Stock") && p.stockStatus === "Out of Stock");
        if (!ok) return false;
      }
      if (Number.isFinite(min) && p.price < min) return false;
      if (Number.isFinite(max) && p.price > max) return false;
      return true;
    });
  }, [cat, avail, brandF, minP, maxP]);

  function toggle(arr: string[], set: (v: string[]) => void, v: string) {
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  }

  const title =
    cat.length === 1 ? cat[0]! : cat.length > 1 ? "Filtered catalog" : "Wholesale medical catalog";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 text-sm text-slate-600">
          <div className="flex flex-wrap gap-4">
            <span>Track order</span>
            <span>Support</span>
            <span>API docs</span>
          </div>
          <span>1‑800‑555‑0142</span>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            MediCorp
          </Link>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <span>Products</span>
            <span>Solutions</span>
            <span>Industries</span>
            <span>Resources</span>
          </nav>
          <div className="relative hidden max-w-md flex-1 md:block">
            <IconBox name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-sky-500 focus:ring-2"
              placeholder="Search catalog..."
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600">Sign in</span>
            <button
              type="button"
              className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Request quote
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-8">
        <aside className="hidden w-56 shrink-0 space-y-6 lg:block">
          <FilterBlock title="Category">
            {categoryList.map((c) => (
              <label key={c} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={cat.includes(c)}
                  onChange={() => toggle(cat, setCat, c)}
                  className="rounded border-slate-300 text-sky-600"
                />
                {c}
              </label>
            ))}
          </FilterBlock>
          <FilterBlock title="Availability">
            {["In Stock", "Low Stock", "Critical", "Out of Stock"].map((a) => (
              <label key={a} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={avail.includes(a)}
                  onChange={() => toggle(avail, setAvail, a)}
                  className="rounded border-slate-300 text-sky-600"
                />
                {a}
              </label>
            ))}
          </FilterBlock>
          <FilterBlock title="Brand">
            {brandList.map((b) => (
              <label key={b} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={brandF.includes(b)}
                  onChange={() => toggle(brandF, setBrandF, b)}
                  className="rounded border-slate-300 text-sky-600"
                />
                {b}
              </label>
            ))}
          </FilterBlock>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Price range</p>
            <div className="mt-2 flex gap-2">
              <input
                value={minP}
                onChange={(e) => setMinP(e.target.value)}
                placeholder="Min"
                className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
              />
              <input
                value={maxP}
                onChange={(e) => setMaxP(e.target.value)}
                placeholder="Max"
                className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
              />
            </div>
            <button type="button" className="mt-2 w-full rounded bg-slate-900 py-1.5 text-xs font-semibold text-white">
              Apply
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
              <p className="mt-1 text-sm text-slate-600">
                Real manufacturer-style SKUs and imagery; pricing is list MSRP. Availability follows the same stock model
                as Inventory.
              </p>
            </div>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
              <option>Best selling</option>
              <option>Price: low to high</option>
              <option>Price: high to low</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {cat.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
                Category: {c}
                <button type="button" className="text-sky-600 hover:text-sky-900" onClick={() => setCat(cat.filter((x) => x !== c))}>
                  ×
                </button>
              </span>
            ))}
            {brandF.map((b) => (
              <span key={b} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800">
                Brand: {b}
                <button type="button" onClick={() => setBrandF(brandF.filter((x) => x !== b))}>
                  ×
                </button>
              </span>
            ))}
            {(cat.length > 0 || brandF.length > 0 || avail.length > 0) && (
              <button
                type="button"
                className="text-xs font-semibold text-sky-600 hover:underline"
                onClick={() => {
                  setCat([]);
                  setBrandF([]);
                  setAvail([]);
                  setMinP("");
                  setMaxP("");
                }}
              >
                Clear all
              </button>
            )}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <article key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-square bg-slate-100">
                  <Image src={p.image} alt={p.name} fill className="object-cover" sizes="320px" />
                  {p.badge && (
                    <span className="absolute left-2 top-2 rounded bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs text-slate-500">
                    {p.brand} · <span className="font-mono text-slate-400">{p.sku}</span>
                  </p>
                  <h3 className="mt-1 font-semibold text-slate-900">{p.name}</h3>
                  <ul className="mt-2 list-inside list-disc text-xs text-slate-600">
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xl font-bold text-sky-600">
                    ${p.price.toFixed(2)} {p.currency}
                  </p>
                  <p className={`text-xs font-semibold ${stockColor(p.stockStatus)}`}>{p.stockStatus}</p>
                  <div className="mt-auto flex gap-2 pt-4">
                    <input
                      type="number"
                      min={1}
                      defaultValue={1}
                      className="w-14 rounded border border-slate-200 px-2 py-2 text-center text-sm"
                    />
                    <button
                      type="button"
                      className="flex-1 rounded-lg bg-sky-600 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                    >
                      Add to order
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center gap-1">
            {[1, 2, 3, "…", 17].map((p, i) => (
              <button
                key={i}
                type="button"
                className={`min-w-[2.25rem] rounded-lg px-2 py-2 text-sm font-medium ${
                  p === 1 ? "bg-sky-600 text-white" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </main>
      </div>

      <footer className="mt-12 bg-slate-900 py-10 text-sm text-slate-400">
        <div className="mx-auto max-w-7xl px-4 text-center">MediCorp B2B · synthetic orders drive analytics in Admin</div>
      </footer>
    </div>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</p>
      <div className="mt-2 space-y-2">{children}</div>
    </div>
  );
}
