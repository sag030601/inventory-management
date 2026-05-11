import Link from "next/link";
import { IconBox } from "@/components/icons";
import { userProfile } from "@/data/dummy";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: "layout-dashboard" as const },
  { href: "/inventory", label: "Inventory", icon: "package" as const },
  { href: "/orders", label: "Orders", icon: "shopping-cart" as const },
  { href: "/invoices", label: "Invoices", icon: "file-text" as const },
  { href: "/settings", label: "Settings", icon: "settings" as const },
];

export function AdminSidebar({ active }: { active: string }) {
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--mc-primary)] text-white">
          <IconBox name="plus" className="h-5 w-5" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-slate-900">MediCorp</span>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-3">
        {nav.map((item) => {
          const isActive = active === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-sky-50 text-[var(--mc-primary)]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <IconBox name={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
            {userProfile.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">{userProfile.name}</p>
            <p className="text-xs text-slate-500">{userProfile.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
