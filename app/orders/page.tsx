import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Orders",
  description: "Manage purchase orders and restock requests.",
};

const mockOrders = [
  {
    id: "ORD-2851",
    supplier: "TechVision Co.",
    items: 3,
    total: 4599.97,
    status: "pending" as const,
    date: "2026-08-07",
  },
  {
    id: "ORD-2847",
    supplier: "FashionForward Inc.",
    items: 1,
    total: 999.8,
    status: "processing" as const,
    date: "2026-08-06",
  },
  {
    id: "ORD-2840",
    supplier: "FlexFit Sports",
    items: 2,
    total: 2149.5,
    status: "completed" as const,
    date: "2026-08-01",
  },
];

const statusVariant = {
  pending: "outline" as const,
  processing: "secondary" as const,
  completed: "default" as const,
};

export default function OrdersPage() {
  return (
    <DashboardShell
      title="Orders"
      subtitle="Track and manage purchase orders"
    >
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button size="sm" className="gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Create Order
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 grid-cols-3">
          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs text-muted-foreground font-medium">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">1</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs text-muted-foreground font-medium">Processing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">1</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs text-muted-foreground font-medium">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">1</p>
            </CardContent>
          </Card>
        </div>

        {/* Orders table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Order ID</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-muted/40">
                    <TableCell className="pl-6 font-mono text-sm font-semibold">
                      {order.id}
                    </TableCell>
                    <TableCell>{order.supplier}</TableCell>
                    <TableCell>{order.items}</TableCell>
                    <TableCell className="font-medium">
                      {formatCurrency(order.total)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[order.status]} className="text-xs capitalize">
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-sm text-muted-foreground">
                      {formatDate(order.date)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
