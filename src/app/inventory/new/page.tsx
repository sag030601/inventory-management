import { AdminShell } from "@/components/AdminShell";
import { AddProductForm } from "./AddProductForm";

export default function NewProductPage() {
  return (
    <AdminShell activeNav="/inventory">
      <AddProductForm />
    </AdminShell>
  );
}
