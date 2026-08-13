import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDownIcon, ArrowUpIcon, ArrowRightLeftIcon } from "lucide-react";
import { transactions } from "@/lib/data";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Reports",
  description: "View stock movement history and generate inventory reports.",
};

function typeIcon(type: "in" | "out" | "adjustment") {
  if (type === "in") return <ArrowDownIcon className="w-3.5 h-3.5 text-emerald-600" />;
  if (type === "out") return <ArrowUpIcon className="w-3.5 h-3.5 text-rose-600" />;
  return <ArrowRightLeftIcon className="w-3.5 h-3.5 text-amber-600" />;
}

export default function ReportsPage() {
  return (
    <DashboardShell
      title="Reports"
      subtitle="Stock movement history and transaction logs"
    >
      <div className="space-y-6">
        {/* Summary cards */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Received</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-emerald-600">
                +{transactions.filter(t => t.type === "in").reduce((s, t) => s + t.quantity, 0)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Units received this period</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Dispatched</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-rose-600">
                -{transactions.filter(t => t.type === "out").reduce((s, t) => s + t.quantity, 0)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Units dispatched this period</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Adjustments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-amber-600">
                {transactions.filter(t => t.type === "adjustment").length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Manual adjustments recorded</p>
            </CardContent>
          </Card>
        </div>

        {/* Full transaction log */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction Log</CardTitle>
            <CardDescription>Complete stock movement history</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Type</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Note</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead className="pr-6">Date & Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id} className="hover:bg-muted/40">
                      <TableCell className="pl-6">
                        <div className="flex items-center gap-1.5">
                          {typeIcon(tx.type)}
                          <Badge
                            variant={
                              tx.type === "in"
                                ? "default"
                                : tx.type === "out"
                                ? "destructive"
                                : "secondary"
                            }
                            className="text-xs capitalize"
                          >
                            {tx.type}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium max-w-[180px]">
                        <p className="truncate">{tx.productName}</p>
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "font-semibold",
                            tx.type === "in"
                              ? "text-emerald-600"
                              : tx.type === "out"
                              ? "text-rose-600"
                              : "text-amber-600"
                          )}
                        >
                          {tx.type === "in" ? "+" : tx.type === "out" ? "-" : ""}
                          {Math.abs(tx.quantity)}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[200px]">
                        <p className="truncate">{tx.note}</p>
                      </TableCell>
                      <TableCell className="text-sm">{tx.user}</TableCell>
                      <TableCell className="pr-6 text-sm text-muted-foreground whitespace-nowrap">
                        {formatDateTime(tx.date)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
