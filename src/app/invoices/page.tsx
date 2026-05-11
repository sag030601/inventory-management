import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";

export default function InvoicesPage() {
  return (
    <AdminShell activeNav="/invoices">
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <h1 className="text-xl font-semibold text-slate-900">Invoices</h1>
        <p className="text-sm text-slate-500">Placeholder for billing documents.</p>
      </header>
      <main className="p-6">
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
          Demo only.
          <div className="mt-4">
            <Link href="/dashboard" className="text-sky-600 hover:underline">
              Dashboard
            </Link>
          </div>
        </div>
      </main>
    </AdminShell>
  );
}
