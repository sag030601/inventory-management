import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { IconBox } from "@/components/icons";
import { inventoryItems } from "@/data/dummy";
import { InventoryClient } from "./InventoryClient";

export default function InventoryPage() {
  return (
    <AdminShell activeNav="/inventory">
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Inventory management</h1>
            <p className="text-sm text-slate-500">Manage and track your medical supplies.</p>
          </div>
          <Link
            href="/inventory/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--mc-primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--mc-primary-hover)]"
          >
            <IconBox name="plus" className="h-4 w-4 text-white" />
            Add new item
          </Link>
        </div>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <InventoryClient items={inventoryItems} />
      </main>
    </AdminShell>
  );
}
