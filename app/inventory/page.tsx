import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { InventoryTable } from "@/components/inventory/inventory-table";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Inventory",
  description: "Manage your product inventory, track stock levels and SKUs.",
};

export default function InventoryPage() {
  return (
    <DashboardShell
      title="Inventory"
      subtitle="Manage and track all your products and stock levels"
    >
      <InventoryTable products={products} />
    </DashboardShell>
  );
}
