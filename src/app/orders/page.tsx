import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { orderRows, REFERENCE_DATE_MS } from "@/data/dummy";
import { OrdersTable } from "./OrdersTable";

export default function OrdersPage() {
  const last30 = orderRows.filter((r) => {
    const t = Date.parse(`${r.placedAt}T12:00:00.000Z`);
    return !Number.isNaN(t) && t >= REFERENCE_DATE_MS - 30 * 86_400_000;
  });
  const sum = last30.reduce((s, r) => s + r.subtotal, 0);

  return (
    <AdminShell activeNav="/orders">
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Sales orders</h1>
            <p className="text-sm text-slate-500">
              Synthetic B2B orders (last 30 days subtotal ≈{" "}
              {sum.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}) — ties
              to dashboard revenue.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-sky-600 hover:underline"
          >
            View analytics →
          </Link>
        </div>
      </header>
      <main className="flex-1 p-6">
        <OrdersTable rows={orderRows} />
        <p className="mt-6 text-center text-xs text-slate-400">
          <Link href="/inventory" className="text-sky-600 hover:underline">
            Inventory
          </Link>
          {" · "}
          <Link href="/catalog" className="text-sky-600 hover:underline">
            Catalog
          </Link>
        </p>
      </main>
    </AdminShell>
  );
}
