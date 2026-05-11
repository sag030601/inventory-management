import Image from "next/image";
import Link from "next/link";
import { landingCategories, landingFeatured } from "@/data/dummy";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-sky-600 text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="flex flex-wrap gap-4">
            <span className="cursor-pointer hover:underline">Track Order</span>
            <span className="cursor-pointer hover:underline">Help &amp; FAQs</span>
            <span className="cursor-pointer hover:underline">Daily Deals</span>
          </div>
          <span>1‑800‑555‑0199</span>
        </div>
      </div>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 text-lg text-white">
              +
            </span>
            MediCorp Store
          </Link>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/catalog" className="hover:text-sky-600">
              Products
            </Link>
            <span>Solutions</span>
            <span>Resources</span>
          </nav>
          <div className="flex flex-1 justify-center md:max-w-md">
            <div className="relative w-full">
              <input
                type="search"
                placeholder="Search products..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-10 text-sm outline-none ring-sky-500 focus:ring-2"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                ⌕
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-sky-600">
              Admin
            </Link>
            <Link
              href="/catalog"
              className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Shop catalog
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Premium health &amp; medical supplies
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Vitamins, diagnostics, PPE, and home care — curated for clinics and online storefronts. Powered by
            MediCorp SaaS inventory.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
            >
              Shop all products
            </Link>
            <Link
              href="/inventory"
              className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Open admin console
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            124,000+ happy users · Easy 30‑day returns · Dummy data for demo
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop"
            alt="Healthcare supplies"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 p-4 text-sm shadow-md backdrop-blur">
            <p className="font-medium text-slate-900">&ldquo;Fast shipping and accurate stock levels.&rdquo;</p>
            <p className="mt-1 text-slate-500">— Demo testimonial</p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-slate-50 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Fast & free shipping", d: "Orders over $49 ship free in 2 business days." },
            { t: "Auto‑refill", d: "Subscriptions for recurring clinical supplies." },
            { t: "Certified quality", d: "Lot tracking and compliance-ready records." },
            { t: "24/7 support", d: "Expert help for procurement teams." },
          ].map((x) => (
            <div key={x.t} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                ✓
              </div>
              <h3 className="font-semibold text-slate-900">{x.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Shop by category</h2>
            <p className="mt-1 text-slate-600">Browse curated groups (static demo).</p>
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-sky-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {landingCategories.map((c) => (
            <Link
              key={c.label}
              href="/catalog"
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:border-sky-200 hover:shadow-md"
            >
              <span className="text-3xl">{c.emoji}</span>
              <span className="mt-3 text-xs font-medium text-slate-800">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Today&apos;s top picks</h2>
            <div className="flex gap-2 rounded-lg bg-white p-1 shadow-sm">
              {["Best Sellers", "New", "On Sale"].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    i === 0 ? "bg-sky-600 text-white" : "text-slate-600"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {landingFeatured.map((p) => (
              <article
                key={p.name}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-square">
                  <Image src={p.image} alt={p.name} fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" />
                  <span className="absolute left-2 top-2 rounded bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    {p.badge}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{p.category}</p>
                  <h3 className="mt-1 font-semibold text-slate-900">{p.name}</h3>
                  <p className="mt-1 text-xs text-amber-600">★ {p.rating}</p>
                  <p className="mt-2 text-lg font-bold text-sky-600">${p.price.toFixed(2)}</p>
                  <button
                    type="button"
                    className="mt-3 w-full rounded-lg bg-sky-600 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 py-12 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold text-white">MediCorp</p>
            <p className="mt-2 text-sm">E‑commerce + inventory SaaS demo with Node (Next.js) frontend.</p>
          </div>
          {["Shop", "Customer care", "Company"].map((col) => (
            <div key={col}>
              <p className="font-semibold text-white">{col}</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>Catalog</li>
                <li>Track order</li>
                <li>Contact</li>
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-slate-800 px-4 pt-6 text-center text-xs">
          © {new Date().getFullYear()} MediCorp demo · Privacy · Terms
        </p>
      </footer>
    </div>
  );
}
