import * as React from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowRightLeftIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDateTime } from "@/lib/utils";
import type { StockTransaction } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RecentTransactionsProps {
  transactions: StockTransaction[];
}

function TransactionIcon({ type }: { type: StockTransaction["type"] }) {
  if (type === "in")
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/30">
        <ArrowDownIcon className="w-4 h-4 text-emerald-600" />
      </div>
    );
  if (type === "out")
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950/30">
        <ArrowUpIcon className="w-4 h-4 text-rose-600" />
      </div>
    );
  return (
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/30">
      <ArrowRightLeftIcon className="w-4 h-4 text-amber-600" />
    </div>
  );
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Latest stock movements across warehouse</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.slice(0, 6).map((tx) => (
            <div key={tx.id} className="flex items-start gap-3">
              <TransactionIcon type={tx.type} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-none truncate">
                  {tx.productName}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  {tx.note}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {formatDateTime(tx.date)} · {tx.user}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={cn(
                    "text-sm font-semibold",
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
                <Badge
                  variant="outline"
                  className="ml-1 text-xs capitalize hidden sm:inline-flex"
                >
                  {tx.type}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
