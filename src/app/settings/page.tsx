import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";

export default function SettingsPage() {
  return (
    <AdminShell activeNav="/settings">
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <h1 className="text-xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Tenant, users, and integrations would live here.</p>
      </header>
      <main className="p-6">
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
          Configure your workspace (demo).
          <div className="mt-4">
            <Link href="/" className="text-sky-600 hover:underline">
              Storefront
            </Link>
          </div>
        </div>
      </main>
    </AdminShell>
  );
}
