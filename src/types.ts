export enum ProductType {
  BOOK = "book",
  BEVERAGE = "beverage",
  FOOD = "food",
}

export enum OrderStatus {
  PENDING = "PENDING",
  PREPARING = "PREPARING",
  READY = "READY",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

export enum PaymentMethod {
  CASH = "cash",
  CREDIT = "credit",
  DEBIT = "debit",
  PIX = "pix",
  GIFT = "gift",
}

export enum TableStatus {
  AVAILABLE = "available",
  OCCUPIED = "occupied",
}

export enum UserRole {
  ADMIN = "ADMIN",
  MANAGER = "MANAGER",
  WAITER = "WAITER",
  CASHIER = "CASHIER",
  KITCHEN = "KITCHEN",
}

export interface Product {
  id: string;
  type: ProductType;
  name: string;
  price: number;
  stock?: number;
  isbn?: string;
  author?: string;
  publisher?: string;
  synopsis?: string;
  categoryId: string;
  imageUrl?: string;
  preparationTime?: number;
  ingredients?: string[];
}

export interface Category {
  id: string;
  name: string;
  type: ProductType;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: string;
  tableId?: string;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  customerId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
  location: string;
  status: TableStatus;
}

export interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  loyaltyPoints: number;
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  accessToken?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type View =
  | "home"
  | "pos"
  | "products"
  | "tables"
  | "orders"
  | "customers"
  | "reports"
  | "settings";