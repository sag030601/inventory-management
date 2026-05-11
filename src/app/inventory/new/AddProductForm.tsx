"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconBox } from "@/components/icons";
import { brands, categories } from "@/data/dummy";

export function AddProductForm() {
  const [selling, setSelling] = useState("");
  const [cost, setCost] = useState("");
  const [chargeTax, setChargeTax] = useState(true);
  const [trackStock, setTrackStock] = useState(true);
  const [visibility, setVisibility] = useState<"online" | "pos" | "hidden">("online");

  const margin = useMemo(() => {
    const s = parseFloat(selling);
    const c = parseFloat(cost);
    if (!Number.isFinite(s) || !Number.isFinite(c) || s <= 0) return null;
    return (((s - c) / s) * 100).toFixed(1);
  }, [selling, cost]);

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/inventory"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
            aria-label="Back"
          >
            <IconBox name="arrow-left" />
          </Link>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              Inventory <span className="text-slate-400">/</span> Add new product
            </p>
            <h1 className="truncate text-lg font-semibold text-slate-900">Add new product</h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">
            Cancel
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Save draft
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--mc-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--mc-primary-hover)]"
          >
            <IconBox name="check" className="h-4 w-4 text-white" />
            Publish product
          </button>
        </div>
      </header>

      <div className="grid flex-1 gap-6 p-6 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Basic information</h2>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Product name <span className="text-rose-500">*</span>
                </span>
                <input
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
                  placeholder="e.g. Amoxicillin 500mg Capsules"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    SKU <span className="text-rose-500">*</span>
                  </span>
                  <input
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
                    placeholder="e.g. MED-AMX-500"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Barcode (UPC/EAN)</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
                    placeholder="Scan or enter barcode"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Brand / manufacturer</span>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2">
                    <option value="">Select brand</option>
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">
                    Category <span className="text-rose-500">*</span>
                  </span>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2">
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Description</span>
                <div className="mt-1 overflow-hidden rounded-lg border border-slate-200">
                  <div className="flex gap-1 border-b border-slate-100 bg-slate-50 px-2 py-1.5 text-xs text-slate-600">
                    <button type="button" className="rounded px-2 py-0.5 hover:bg-white">
                      B
                    </button>
                    <button type="button" className="rounded px-2 py-0.5 hover:bg-white">
                      I
                    </button>
                    <button type="button" className="rounded px-2 py-0.5 hover:bg-white">
                      List
                    </button>
                    <button type="button" className="rounded px-2 py-0.5 hover:bg-white">
                      Link
                    </button>
                  </div>
                  <textarea
                    rows={5}
                    className="w-full resize-none border-0 px-3 py-2 text-sm outline-none focus:ring-0"
                    placeholder="Enter detailed product description, medical uses, and warnings..."
                  />
                </div>
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 border-dashed bg-white p-8 text-center shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Product media</h2>
            <p className="mt-4 text-sm text-slate-600">
              Drag and drop your images here or click to browse from your computer
            </p>
            <p className="mt-2 text-xs text-slate-400">Recommended: 1200 × 1200px (PNG, JPG, WEBP)</p>
            <button
              type="button"
              className="mt-6 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Choose files
            </button>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Pricing</h2>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Selling price <span className="text-rose-500">*</span>
                </span>
                <div className="relative mt-1">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                  <input
                    value={selling}
                    onChange={(e) => setSelling(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-8 pr-3 text-sm outline-none ring-sky-500 focus:ring-2"
                    placeholder="0.00"
                  />
                </div>
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Cost price</span>
                  <div className="relative mt-1">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-8 pr-3 text-sm outline-none ring-sky-500 focus:ring-2"
                      placeholder="0.00"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Margin</span>
                  <div className="relative mt-1">
                    <input
                      readOnly
                      value={margin === null ? "" : margin}
                      placeholder="—"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-sm text-slate-700"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
                  </div>
                </label>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
                <span className="text-sm text-slate-700">Charge tax on this product</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={chargeTax}
                  onClick={() => setChargeTax(!chargeTax)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${chargeTax ? "bg-sky-600" : "bg-slate-300"}`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${chargeTax ? "left-5" : "left-0.5"}`}
                  />
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Inventory tracking</h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
                <span className="text-sm text-slate-700">Track stock quantity</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={trackStock}
                  onClick={() => setTrackStock(!trackStock)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${trackStock ? "bg-sky-600" : "bg-slate-300"}`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${trackStock ? "left-5" : "left-0.5"}`}
                  />
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Initial stock</span>
                  <input
                    type="number"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
                    placeholder="0"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Low stock alert</span>
                  <input
                    type="number"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
                    placeholder="10"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Storage location / bin</span>
                <input
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2"
                  placeholder="e.g. Aisle 4, Shelf B"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Expiry date (optional)</span>
                <div className="relative mt-1">
                  <input
                    type="text"
                    className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-10 text-sm outline-none ring-sky-500 focus:ring-2"
                    placeholder="MM/DD/YYYY"
                  />
                  <IconBox name="calendar" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Status</h2>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Product status</span>
                <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-500 focus:ring-2">
                  <option>Active (ready to sell)</option>
                  <option>Draft</option>
                  <option>Archived</option>
                </select>
              </label>
              <fieldset>
                <legend className="text-sm font-medium text-slate-700">Visibility</legend>
                <div className="mt-2 space-y-2">
                  {[
                    { id: "online" as const, label: "Online store & POS" },
                    { id: "pos" as const, label: "POS only (in-store)" },
                    { id: "hidden" as const, label: "Hidden" },
                  ].map((opt) => (
                    <label key={opt.id} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                      <input
                        type="radio"
                        name="vis"
                        checked={visibility === opt.id}
                        onChange={() => setVisibility(opt.id)}
                        className="border-slate-300 text-sky-600 focus:ring-sky-500"
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
