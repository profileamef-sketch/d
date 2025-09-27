
import { mockProducts, mockCategories, mockTransactions, mockUsers } from '../constants';
import { Product, Category, Transaction, User, HeldReceipt, ReceiptItem } from '../types';

// This is a mock service. In a real application, this would interact with IndexedDB or a remote API.

class DBService {
  private products: Product[];
  private categories: Category[];
  private transactions: Transaction[];
  private users: User[];
  private heldReceipts: HeldReceipt[];
  private nextUserId: number;
  private nextHeldReceiptId: number;

  constructor() {
    this.products = [...mockProducts];
    this.categories = [...mockCategories];
    this.transactions = [...mockTransactions];
    this.users = [...mockUsers];
    this.heldReceipts = [];
    this.nextUserId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
    this.nextHeldReceiptId = 1;
  }

  // Product methods
  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  // Category methods
  getCategories(): Category[] {
    return this.categories;
  }

  // Transaction methods
  getTransactions(): Transaction[] {
    return this.transactions;
  }

  addTransaction(transaction: Omit<Transaction, 'id' | 'date'>): Transaction {
    const newTransaction: Transaction = {
      ...transaction,
      id: `TRN${(this.transactions.length + 1).toString().padStart(3, '0')}`,
      date: new Date(),
    };

    // Simulate stock reduction
    newTransaction.items.forEach(item => {
        const product = this.products.find(p => p.id === item.id);
        if(product) {
            product.stock -= item.quantity;
        }
    });

    this.transactions.push(newTransaction);
    console.log("New transaction added, stock updated", newTransaction);
    return newTransaction;
  }
  
  // Held Receipt methods
  getHeldReceipts(): HeldReceipt[] {
      return this.heldReceipts;
  }
  
  holdReceipt(items: ReceiptItem[], name?: string): HeldReceipt {
      const newHeldReceipt: HeldReceipt = {
          id: `HELD${(this.nextHeldReceiptId++).toString().padStart(3, '0')}`,
          date: new Date(),
          items,
          name: name || `Bon ${this.nextHeldReceiptId -1}`
      };
      this.heldReceipts.push(newHeldReceipt);
      console.log("Receipt held:", newHeldReceipt);
      return newHeldReceipt;
  }

  getHeldReceipt(id: string): HeldReceipt | undefined {
    return this.heldReceipts.find(r => r.id === id);
  }
  
  deleteHeldReceipt(id: string): boolean {
      const index = this.heldReceipts.findIndex(r => r.id === id);
      if (index !== -1) {
          this.heldReceipts.splice(index, 1);
          console.log("Held receipt deleted:", id);
          return true;
      }
      return false;
  }

  // User methods
  getUsers(): User[] {
    return this.users;
  }

  addUser(user: Omit<User, 'id'>): User {
    const newUser: User = { ...user, id: this.nextUserId++ };
    this.users.push(newUser);
    return newUser;
  }
  
  updateUser(updatedUser: User): User | undefined {
      const index = this.users.findIndex(u => u.id === updatedUser.id);
      if (index !== -1) {
          this.users[index] = updatedUser;
          return this.users[index];
      }
      return undefined;
  }

  deleteUser(userId: number): boolean {
      const index = this.users.findIndex(u => u.id === userId);
      if (index !== -1) {
          this.users.splice(index, 1);
          return true;
      }
      return false;
  }
}

export const dbService = new DBService();