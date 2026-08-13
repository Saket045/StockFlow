"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { ChartDataPoint } from "@/lib/types";

interface StockTrendChartProps {
  data: ChartDataPoint[];
}

const chartConfig = {
  received: {
    label: "Received",
    color: "var(--color-chart-1)",
  },
  dispatched: {
    label: "Dispatched",
    color: "var(--color-chart-2)",
  },
};

export function StockTrendChart({ data }: StockTrendChartProps) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Stock Movement Trend</CardTitle>
        <CardDescription>
          Units received vs dispatched over the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <AreaChart data={data} margin={{ left: 0, right: 8 }}>
            <defs>
              <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-chart-1)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-chart-1)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorDispatched" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-chart-2)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-chart-2)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              className="text-xs fill-muted-foreground"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              className="text-xs fill-muted-foreground"
              width={40}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="received"
              stroke="var(--color-chart-1)"
              strokeWidth={2}
              fill="url(#colorReceived)"
            />
            <Area
              type="monotone"
              dataKey="dispatched"
              stroke="var(--color-chart-2)"
              strokeWidth={2}
              fill="url(#colorDispatched)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
