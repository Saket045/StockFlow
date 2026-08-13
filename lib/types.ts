export type ProductStatus = "in-stock" | "low-stock" | "out-of-stock";
export type ProductCategory =
  | "Electronics"
  | "Clothing"
  | "Food & Beverage"
  | "Furniture"
  | "Tools"
  | "Health & Beauty"
  | "Sports"
  | "Books";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  stock: number;
  minStock: number;
  status: ProductStatus;
  supplier: string;
  lastUpdated: string;
  image?: string;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  productsCount: number;
  rating: number;
}

export interface StockTransaction {
  id: string;
  productId: string;
  productName: string;
  type: "in" | "out" | "adjustment";
  quantity: number;
  note: string;
  date: string;
  user: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalValue: number;
  lowStockItems: number;
  outOfStockItems: number;
  totalSuppliers: number;
  recentTransactions: number;
}

export interface ChartDataPoint {
  month: string;
  received: number;
  dispatched: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  value: number;
  fill: string;
}
