
import { User, UserRole, Category, Product, Transaction, PaymentMethod } from './types';

export const mockUsers: User[] = [
  { id: 1, name: 'Admin User', role: UserRole.ADMIN },
  { id: 2, name: 'Sales User', role: UserRole.USER },
  { id: 3, name: 'Master User', role: UserRole.MASTER },
];

export const mockCategories: Category[] = [
  { id: 1, name: 'Băuturi', image: 'https://picsum.photos/seed/beverages/200' },
  { id: 2, name: 'Snacks', image: 'https://picsum.photos/seed/snacks/200' },
  { id: 3, name: 'Patiserie', image: 'https://picsum.photos/seed/pastry/200' },
  { id: 4, name: 'Cafea', image: 'https://picsum.photos/seed/coffee/200' },
  { id: 5, name: 'Sandwich-uri', image: 'https://picsum.photos/seed/sandwich/200' },
  { id: 6, name: 'Produse de Bază', image: 'https://picsum.photos/seed/basics/200' },
];

export const mockProducts: Product[] = [
  { id: 1, name: 'Apă Plată 0.5L', code: 'P001', barcode: '594000000001', categoryId: 1, price: 3.5, vat: 9, stock: 150, unit: 'buc' },
  { id: 2, name: 'Coca-Cola 0.5L', code: 'P002', barcode: '594000000002', categoryId: 1, price: 5.0, vat: 19, stock: 80, unit: 'buc' },
  { id: 3, name: 'Chips Lays Sare', code: 'P003', barcode: '594000000003', categoryId: 2, price: 6.5, vat: 9, stock: 45, unit: 'buc' },
  { id: 4, name: 'Croissant Ciocolată', code: 'P004', barcode: '594000000004', categoryId: 3, price: 4.0, vat: 9, stock: 0, unit: 'buc' },
  { id: 5, name: 'Espresso Scurt', code: 'P005', barcode: '594000000005', categoryId: 4, price: 7.0, vat: 19, stock: 1000, unit: 'buc' },
  { id: 6, name: 'Cappuccino', code: 'P006', barcode: '594000000006', categoryId: 4, price: 9.0, vat: 19, stock: 1000, unit: 'buc' },
  { id: 7, name: 'Sandwich Pui', code: 'P007', barcode: '594000000007', categoryId: 5, price: 15.0, vat: 9, stock: 12, unit: 'buc' },
  { id: 8, name: 'Sandwich Brânză', code: 'P008', barcode: '594000000008', categoryId: 5, price: 14.0, vat: 9, stock: -5, unit: 'buc' },
  { id: 9, name: 'Pâine Feliată', code: 'P009', barcode: '594000000009', categoryId: 6, price: 8.0, vat: 9, stock: 25, unit: 'buc' },
  { id: 10, name: 'Lapte 1L', code: 'P010', barcode: '594000000010', categoryId: 6, price: 7.5, vat: 9, stock: 30, unit: 'buc' },
];

export const mockTransactions: Transaction[] = [
    { 
        id: 'TRN001', 
        date: new Date(new Date().setDate(new Date().getDate() - 1)), 
        items: [
            {...mockProducts[1], quantity: 2, discount: 0},
            {...mockProducts[2], quantity: 1, discount: 10}
        ],
        total: (5.0 * 2) + (6.5 * 1 * 0.9),
        paymentMethod: PaymentMethod.CARD
    },
    { 
        id: 'TRN002', 
        date: new Date(), 
        items: [
            {...mockProducts[4], quantity: 1, discount: 0},
            {...mockProducts[5], quantity: 1, discount: 0}
        ],
        total: 7.0 + 9.0,
        paymentMethod: PaymentMethod.CASH
    },
     { 
        id: 'TRN003', 
        date: new Date(new Date().setDate(new Date().getDate() - 2)), 
        items: [
            {...mockProducts[0], quantity: 5, discount: 0},
            {...mockProducts[9], quantity: 2, discount: 0},
            {...mockProducts[8], quantity: 1, discount: 0}
        ],
        total: (3.5 * 5) + (7.5 * 2) + 8.0,
        paymentMethod: PaymentMethod.CARD
    },
];
