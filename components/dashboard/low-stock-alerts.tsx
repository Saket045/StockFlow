import * as React from "react";
import Link from "next/link";
import { AlertTriangle, XCircle, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getStatusVariant, getStatusLabel, getStockPercentage } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface LowStockAlertsProps {
  products: Product[];
}

export function LowStockAlerts({ products }: LowStockAlertsProps) {
  const alertItems = products
    .filter((p) => p.status !== "in-stock")
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Stock Alerts</CardTitle>
          <CardDescription>Items requiring your attention</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/inventory" className="text-xs gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alertItems.map((product) => {
            const pct = getStockPercentage(product.stock, product.minStock);
            const isOut = product.status === "out-of-stock";
            return (
              <div key={product.id} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  {isOut ? (
                    <XCircle className="w-4 h-4 text-destructive shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  )}
                  <p className="text-sm font-medium flex-1 truncate">
                    {product.name}
                  </p>
                  <Badge variant={getStatusVariant(product.status)} className="text-xs shrink-0">
                    {getStatusLabel(product.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <Progress
                    value={pct}
                    className="h-1.5 flex-1"
                  />
                  <span className="text-xs text-muted-foreground whitespace-nowrap w-20 text-right">
                    {product.stock} / {product.minStock * 4}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground pl-6">
                  Min: {product.minStock} units · SKU: {product.sku}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
