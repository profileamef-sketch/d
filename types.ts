
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  MASTER = 'master',
}

export interface User {
  id: number;
  name: string;
  role: UserRole;
}

export interface Category {
  id: number;
  name: string;
  image?: string;
}

export enum StockStatus {
    Positive = 'positive',
    Zero = 'zero',
    Negative = 'negative'
}

export interface Product {
  id: number;
  name: string;
  code: string;
  barcode: string;
  categoryId: number;
  price: number;
  vat: number;
  stock: number;
  unit: string;
}

export interface ReceiptItem extends Product {
  quantity: number;
  discount: number; // as percentage
}

export enum PaymentMethod {
    CASH = 'Numerar',
    CARD = 'Card',
    VOUCHER = 'Voucher',
    OTHER = 'Altul'
}

export interface Transaction {
  id: string;
  date: Date;
  items: ReceiptItem[];
  total: number;
  paymentMethod: PaymentMethod;
}

export interface HeldReceipt {
    id: string;
    date: Date;
    items: ReceiptItem[];
    name?: string; // Optional name for the receipt
}

export interface ZReport {
    id: string;
    date: Date;
    totalSales: number;
    salesByVat: Record<number, number>;
    salesByPaymentMethod: Record<PaymentMethod, number>;
}

export interface ThemeSettings {
  mode: 'light' | 'dark' | 'custom';
  primaryColor: string; // hex
  secondaryColor: string; // hex
}

// Context Types
export interface AuthContextType {
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export interface ThemeContextType {
  themeSettings: ThemeSettings;
  setThemeSettings: (settings: ThemeSettings) => void;
}
