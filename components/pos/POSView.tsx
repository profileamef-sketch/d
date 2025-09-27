import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Category, Product, ReceiptItem } from '../../types';
import { dbService } from '../../services/dbService';
import { LogOut, Search } from 'lucide-react';
import CurrentReceipt from './CurrentReceipt';
import HeldReceiptsModal from './HeldReceiptsModal';
import { useAuth } from '../../hooks/useAuth';

const POSView: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [receipt, setReceipt] = useState<ReceiptItem[]>([]);
  const [heldReceiptsCount, setHeldReceiptsCount] = useState(0);
  const [isHeldReceiptsModalOpen, setHeldReceiptsModalOpen] = useState(false);
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  const updateHeldReceiptsCount = useCallback(() => {
    setHeldReceiptsCount(dbService.getHeldReceipts().length);
  }, []);

  useEffect(() => {
    setCategories(dbService.getCategories());
    setProducts(dbService.getProducts());
    setSelectedCategory(null); // 'Toate'
    updateHeldReceiptsCount();
  }, [updateHeldReceiptsCount]);

  useEffect(() => {
    let result = products;
    if (selectedCategory !== null) {
      result = result.filter(p => p.categoryId === selectedCategory);
    }
    if (searchTerm) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode.includes(searchTerm) ||
        p.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredProducts(result);
  }, [products, selectedCategory, searchTerm]);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  const addToReceipt = (product: Product) => {
    setReceipt(prevReceipt => {
      const existingItem = prevReceipt.find(item => item.id === product.id);
      if (existingItem) {
        return prevReceipt.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevReceipt, { ...product, quantity: 1, discount: 0 }];
    });
    setSearchTerm('');
    searchInputRef.current?.focus();
  };

  const updateReceiptItem = (productId: number, newQuantity: number, newDiscount: number, newPrice: number) => {
    setReceipt(prev => prev.map(item => 
        item.id === productId 
            ? {...item, quantity: newQuantity, discount: newDiscount, price: newPrice} 
            : item
        ).filter(item => item.quantity > 0)
    );
  };
  
  const clearReceipt = useCallback(() => {
    setReceipt([]);
  }, []);

  const handleHoldReceipt = useCallback(() => {
    if (receipt.length > 0) {
      dbService.holdReceipt(receipt);
      clearReceipt();
      updateHeldReceiptsCount();
    }
  }, [receipt, clearReceipt, updateHeldReceiptsCount]);
  
  const handleResumeReceipt = useCallback((receiptId: string) => {
    if (receipt.length > 0) {
      if(!window.confirm("Bonul curent va fi înlocuit. Doriți să continuați?")) {
        return;
      }
    }
    const heldReceipt = dbService.getHeldReceipt(receiptId);
    if (heldReceipt) {
      setReceipt(heldReceipt.items);
      dbService.deleteHeldReceipt(receiptId);
      updateHeldReceiptsCount();
      setHeldReceiptsModalOpen(false);
    }
  }, [receipt.length, updateHeldReceiptsCount]);

  const handleDeleteHeldReceipt = useCallback((receiptId: string) => {
    if(window.confirm("Sunteți sigur că doriți să ștergeți acest bon salvat?")) {
      dbService.deleteHeldReceipt(receiptId);
      updateHeldReceiptsCount();
    }
  }, [updateHeldReceiptsCount]);


  return (
    <div className="flex flex-col h-screen bg-secondary-100 dark:bg-secondary-950">
      <header className="flex items-center justify-between p-2 bg-white dark:bg-secondary-900 shadow-md">
        <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">POS System</h1>
        <div className="flex items-center gap-4">
          <span className="text-secondary-700 dark:text-secondary-300">Utilizator: {currentUser?.name}</span>
          <button onClick={logout} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900 rounded-md hover:bg-red-200 dark:hover:bg-red-800">
            <LogOut size={16} />
            Deconectare
          </button>
        </div>
      </header>
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 p-4 overflow-hidden">
        {/* Products and Categories */}
        <div className="md:col-span-7 flex flex-col h-full overflow-hidden bg-white dark:bg-secondary-900 rounded-lg shadow-lg">
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400" size={20} />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Scanează sau caută produs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-green-400 dark:border-green-600 rounded-lg bg-secondary-50 dark:bg-secondary-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
              />
            </div>
          </div>
          <div className="p-4 border-b border-secondary-200 dark:border-secondary-800">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${selectedCategory === null ? 'bg-primary-600 text-white' : 'bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600'}`}
              >
                Toate
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${selectedCategory === cat.id ? 'bg-primary-600 text-white' : 'bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map(product => (
                <div key={product.id} onClick={() => addToReceipt(product)} className="cursor-pointer group flex flex-col items-center justify-between text-center p-2 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:shadow-xl hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-200 bg-secondary-50 dark:bg-secondary-800">
                   <div className="flex-grow flex flex-col justify-center items-center">
                    <p className="font-semibold text-sm text-secondary-800 dark:text-secondary-200">{product.name}</p>
                    <p className="text-xs text-secondary-500">{product.code}</p>
                  </div>
                  <p className="font-bold text-primary-600 dark:text-primary-400 mt-2">{product.price.toFixed(2)} RON</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Current Receipt */}
        <div className="md:col-span-5 flex flex-col h-full overflow-hidden">
          <CurrentReceipt 
            receiptItems={receipt}
            onUpdateItem={updateReceiptItem}
            onClearReceipt={clearReceipt}
            onHoldReceipt={handleHoldReceipt}
            heldReceiptsCount={heldReceiptsCount}
            onShowHeldReceipts={() => setHeldReceiptsModalOpen(true)}
          />
        </div>
      </main>
      <HeldReceiptsModal
        isOpen={isHeldReceiptsModalOpen}
        onClose={() => setHeldReceiptsModalOpen(false)}
        onResume={handleResumeReceipt}
        onDelete={handleDeleteHeldReceipt}
      />
    </div>
  );
};

export default POSView;
