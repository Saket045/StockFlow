import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ProductStatus } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
}

export function formatDateTime(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export function getStatusVariant(
  status: ProductStatus
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "in-stock":
      return "default";
    case "low-stock":
      return "secondary";
    case "out-of-stock":
      return "destructive";
    default:
      return "outline";
  }
}

export function getStatusLabel(status: ProductStatus): string {
  switch (status) {
    case "in-stock":
      return "In Stock";
    case "low-stock":
      return "Low Stock";
    case "out-of-stock":
      return "Out of Stock";
  }
}

export function getStockPercentage(stock: number, minStock: number): number {
  const target = minStock * 4;
  return Math.min(Math.round((stock / target) * 100), 100);
}
