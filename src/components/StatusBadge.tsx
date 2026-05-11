import type { StockStatus } from "@/data/dummy";

const styles: Record<string, string> = {
  "In Stock": "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  "Low Stock": "bg-amber-50 text-amber-800 ring-amber-600/20",
  Critical: "bg-red-50 text-red-700 ring-red-600/15",
  "Out of Stock": "bg-slate-100 text-slate-600 ring-slate-500/15",
};

export function StatusBadge({ status }: { status: StockStatus | "In Stock" | "Out of Stock" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status] ?? styles["In Stock"]}`}
    >
      {status}
    </span>
  );
}
