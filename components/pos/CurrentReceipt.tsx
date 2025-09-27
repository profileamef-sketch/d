import React, { useMemo, useState } from 'react';
import { ReceiptItem, PaymentMethod } from '../../types';
import { Trash2, Edit, Save, X, DollarSign, Clock, Package, List } from 'lucide-react';
import PaymentModal from './PaymentModal';
import { dbService } from '../../services/dbService';

interface EditState {
    id: number | null;
    quantity: string;
    discount: string;
    price: string;
}

const CurrentReceipt: React.FC<{
  receiptItems: ReceiptItem[];
  onUpdateItem: (productId: number, quantity: number, discount: number, price: number) => void;
  onClearReceipt: () => void;
  onHoldReceipt: () => void;
  heldReceiptsCount: number;
  onShowHeldReceipts: () => void;
}> = ({ receiptItems, onUpdateItem, onClearReceipt, onHoldReceipt, heldReceiptsCount, onShowHeldReceipts }) => {
  const [editing, setEditing] = useState<EditState>({ id: null, quantity: '1', discount: '0', price: '0' });
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);

  const subTotal = useMemo(() => {
    return receiptItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [receiptItems]);

  const totalDiscount = useMemo(() => {
    return receiptItems.reduce((acc, item) => acc + (item.price * item.quantity * item.discount) / 100, 0);
  }, [receiptItems]);
  
  const total = useMemo(() => subTotal - totalDiscount, [subTotal, totalDiscount]);

  const handleEdit = (item: ReceiptItem) => {
    setEditing({ id: item.id, quantity: item.quantity.toString(), discount: item.discount.toString(), price: item.price.toFixed(2) });
  };

  const handleSave = (id: number) => {
    const quantity = parseFloat(editing.quantity);
    const discount = parseFloat(editing.discount);
    const price = parseFloat(editing.price);
    if (!isNaN(quantity) && !isNaN(discount) && !isNaN(price)) {
      onUpdateItem(id, quantity, discount, price);
    }
    setEditing({ id: null, quantity: '1', discount: '0', price: '0' });
  };
  
  const handleCancelEdit = () => {
    setEditing({ id: null, quantity: '1', discount: '0', price: '0' });
  };
  
  const handleRemove = (id: number) => {
      const item = receiptItems.find(i => i.id === id);
      if (item) {
        onUpdateItem(id, 0, item.discount, item.price);
      }
  };
  
  const handleFinalizePayment = (method: PaymentMethod, amountReceived: number) => {
      if(receiptItems.length === 0) return;
      
      dbService.addTransaction({
          items: receiptItems,
          total: total,
          paymentMethod: method
      });

      console.log(`Payment finalized with ${method}. Total: ${total}, Received: ${amountReceived}`);
      onClearReceipt();
      setPaymentModalOpen(false);
  }

  return (
    <div className="bg-white dark:bg-secondary-900 rounded-lg shadow-lg flex flex-col h-full">
      <div className="p-4 border-b border-secondary-200 dark:border-secondary-800 flex justify-between items-center">
        <h2 className="text-lg font-bold">Bon Curent</h2>
        <button onClick={onClearReceipt} disabled={receiptItems.length === 0} className="p-2 text-red-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900 disabled:opacity-50 disabled:cursor-not-allowed">
            <Trash2 size={20} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {receiptItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-secondary-500">
             <Package size={48} className="mb-4" />
             <p>Adaugă produse în bon</p>
          </div>
        ) : (
          <ul className="divide-y divide-secondary-200 dark:divide-secondary-800">
            {receiptItems.map(item => (
              <li key={item.id} className="py-3 px-2 flex flex-col">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-secondary-500">{item.price.toFixed(2)} RON</p>
                  </div>
                  <div className="flex items-center gap-4">
                    {editing.id === item.id ? (
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleSave(item.id)} className="p-1 text-green-500 hover:bg-green-100 dark:hover:bg-green-900 rounded-full"><Save size={16}/></button>
                        <button onClick={handleCancelEdit} className="p-1 text-secondary-500 hover:bg-secondary-200 dark:hover:bg-secondary-700 rounded-full"><X size={16}/></button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(item)} className="p-1 text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-900 rounded-full"><Edit size={16}/></button>
                        <button onClick={() => handleRemove(item.id)} className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded-full"><Trash2 size={16}/></button>
                      </div>
                    )}
                    <span className="font-mono text-right w-24">{((item.price * item.quantity) * (1 - item.discount / 100)).toFixed(2)}</span>
                  </div>
                </div>
                {editing.id === item.id ? (
                  <div className="flex gap-2 mt-2">
                      <div className="flex-1">
                          <label className="text-xs">Cant.</label>
                          <input type="number" step="any" min="0" value={editing.quantity} onChange={e => setEditing({...editing, quantity: e.target.value})} className="w-full p-1 border rounded bg-secondary-100 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"/>
                      </div>
                      <div className="flex-1">
                          <label className="text-xs">Red. %</label>
                          <input type="number" step="any" min="0" max="100" value={editing.discount} onChange={e => setEditing({...editing, discount: e.target.value})} className="w-full p-1 border rounded bg-secondary-100 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"/>
                      </div>
                      <div className="flex-1">
                          <label className="text-xs">Preț</label>
                          <input type="number" step="any" min="0" value={editing.price} onChange={e => setEditing({...editing, price: e.target.value})} className="w-full p-1 border rounded bg-secondary-100 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"/>
                      </div>
                  </div>
                ) : (
                   <div className="text-sm text-secondary-500 mt-1">
                      Cant: {item.quantity} {item.unit} {item.discount > 0 && ` | Red: ${item.discount}%`}
                   </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="p-4 bg-secondary-50 dark:bg-secondary-800/50 border-t border-secondary-200 dark:border-secondary-800">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal:</span><span>{subTotal.toFixed(2)} RON</span></div>
          <div className="flex justify-between text-red-500"><span>Reduceri:</span><span>-{totalDiscount.toFixed(2)} RON</span></div>
          <hr className="border-dashed border-secondary-300 dark:border-secondary-700"/>
          <div className="flex justify-between text-lg font-bold"><span>Total:</span><span>{total.toFixed(2)} RON</span></div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={onHoldReceipt}
              disabled={receiptItems.length === 0}
              className="flex items-center justify-center gap-2 w-full p-3 text-sm font-bold rounded-lg bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600 disabled:opacity-50 disabled:cursor-not-allowed">
                <Clock size={16} /> Pune în Așteptare
            </button>
             <button
              onClick={onShowHeldReceipts}
              className="relative flex items-center justify-center gap-2 w-full p-3 text-sm font-bold rounded-lg bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600">
                <List size={16} /> Bonuri Așteptare
                {heldReceiptsCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                        {heldReceiptsCount}
                    </span>
                )}
            </button>
            <button onClick={() => setPaymentModalOpen(true)} disabled={receiptItems.length === 0} className="col-span-2 flex items-center justify-center gap-2 w-full p-3 text-sm font-bold text-white rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                <DollarSign size={16} /> Încasează
            </button>
        </div>
      </div>
       <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        totalAmount={total}
        onFinalize={handleFinalizePayment}
       />
    </div>
  );
};

export default CurrentReceipt;