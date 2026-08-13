import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SuppliersGrid } from "@/components/suppliers/suppliers-grid";
import { suppliers } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Suppliers",
  description: "Manage your supplier relationships and contact details.",
};

export default function SuppliersPage() {
  return (
    <DashboardShell
      title="Suppliers"
      subtitle="Manage your supplier network and relationships"
    >
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button size="sm" className="gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Add Supplier
          </Button>
        </div>
        <SuppliersGrid suppliers={suppliers} />
      </div>
    </DashboardShell>
  );
}
