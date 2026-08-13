import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { StockTrendChart } from "@/components/dashboard/stock-trend-chart";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { LowStockAlerts } from "@/components/dashboard/low-stock-alerts";
import {
  dashboardStats,
  monthlyChartData,
  categoryBreakdown,
  transactions,
  products,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of your inventory, stock movements and key metrics.",
};

export default function DashboardPage() {
  return (
    <DashboardShell
      title="Dashboard"
      subtitle="Welcome back, Saket. Here's what's happening today."
    >
      <div className="space-y-6">
        {/* KPI Stats */}
        <StatsGrid stats={dashboardStats} />

        {/* Charts row */}
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
          <StockTrendChart data={monthlyChartData} />
          <CategoryChart data={categoryBreakdown} />
        </div>

        {/* Activity row */}
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
          <RecentTransactions transactions={transactions} />
          <LowStockAlerts products={products} />
        </div>
      </div>
    </DashboardShell>
  );
}
