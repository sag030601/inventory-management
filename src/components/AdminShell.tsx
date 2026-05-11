import { AdminSidebar } from "@/components/AdminSidebar";

export function AdminShell({
  activeNav,
  children,
}: {
  activeNav: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar active={activeNav} />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
