import * as React from "react";
import {
  TrendingUp,
  TrendingDown,
  Package,
  DollarSign,
  AlertTriangle,
  XCircle,
  Truck,
  Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { DashboardStats } from "@/lib/types";

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  trend?: { value: number; label: string };
  variant?: "default" | "warning" | "danger" | "success";
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  variant = "default",
}: StatCardProps) {
  const iconColors = {
    default: "text-primary bg-primary/10",
    warning: "text-amber-600 bg-amber-50 dark:bg-amber-950/30",
    danger: "text-destructive bg-destructive/10",
    success: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30",
  };

  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={`p-2 rounded-lg ${iconColors[variant]}`}>
          <Icon className="w-4 h-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            {trend.value >= 0 ? (
              <TrendingUp className="w-3 h-3 text-emerald-500" />
            ) : (
              <TrendingDown className="w-3 h-3 text-destructive" />
            )}
            <span
              className={`text-xs font-medium ${
                trend.value >= 0 ? "text-emerald-600" : "text-destructive"
              }`}
            >
              {trend.value >= 0 ? "+" : ""}
              {trend.value}%
            </span>
            <span className="text-xs text-muted-foreground">{trend.label}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface StatsGridProps {
  stats: DashboardStats;
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      <StatCard
        title="Total Products"
        value={stats.totalProducts}
        description="Active SKUs in inventory"
        icon={Package}
        variant="default"
        trend={{ value: 8, label: "vs last month" }}
      />
      <StatCard
        title="Inventory Value"
        value={formatCurrency(stats.totalValue)}
        description="Current stock valuation"
        icon={DollarSign}
        variant="success"
        trend={{ value: 12.4, label: "vs last month" }}
      />
      <StatCard
        title="Low Stock"
        value={stats.lowStockItems}
        description="Items below minimum threshold"
        icon={AlertTriangle}
        variant="warning"
        trend={{ value: -2, label: "vs last week" }}
      />
      <StatCard
        title="Out of Stock"
        value={stats.outOfStockItems}
        description="Items requiring immediate reorder"
        icon={XCircle}
        variant="danger"
      />
      <StatCard
        title="Suppliers"
        value={stats.totalSuppliers}
        description="Active supplier relationships"
        icon={Truck}
        variant="default"
      />
      <StatCard
        title="Transactions"
        value={stats.recentTransactions}
        description="Stock movements this month"
        icon={Activity}
        variant="success"
        trend={{ value: 5, label: "vs last month" }}
      />
    </div>
  );
}
