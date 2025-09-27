
import React, { useState } from 'react';
import Modal from '../shared/Modal';
import { PaymentMethod } from '../../types';
import { CreditCard, DollarSign, Ticket, HelpCircle } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  onFinalize: (method: PaymentMethod, amount: number) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, totalAmount, onFinalize }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.CASH);
  const [amountReceived, setAmountReceived] = useState<string>(totalAmount.toFixed(2));

  const change = parseFloat(amountReceived) - totalAmount;
  
  const paymentMethods = [
    { name: PaymentMethod.CASH, icon: <DollarSign/> },
    { name: PaymentMethod.CARD, icon: <CreditCard/> },
    { name: PaymentMethod.VOUCHER, icon: <Ticket/> },
    { name: PaymentMethod.OTHER, icon: <HelpCircle/> },
  ]

  const handleFinalize = () => {
    onFinalize(selectedMethod, parseFloat(amountReceived));
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Încasare Bon" className="max-w-md">
      <div className="flex flex-col gap-6">
        <div className="text-center">
            <p className="text-secondary-500">Total de plată</p>
            <p className="text-5xl font-bold text-primary-600 dark:text-primary-400">{totalAmount.toFixed(2)}</p>
            <p className="font-bold">RON</p>
        </div>
        
        <div>
            <p className="mb-2 font-semibold">Metoda de plată:</p>
            <div className="grid grid-cols-2 gap-2">
                {paymentMethods.map(method => (
                     <button key={method.name} onClick={() => setSelectedMethod(method.name)} className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition ${selectedMethod === method.name ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/50' : 'border-transparent bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600'}`}>
                       {method.icon} {method.name}
                    </button>
                ))}
            </div>
        </div>
        
        {selectedMethod === PaymentMethod.CASH && (
             <div>
                <label htmlFor="amountReceived" className="block mb-2 font-semibold">Suma primită:</label>
                <input
                  id="amountReceived"
                  type="number"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                  className="w-full p-2 text-xl text-right border rounded-lg bg-secondary-50 dark:bg-secondary-700 border-secondary-300 dark:border-secondary-600 focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
        )}
        
        {selectedMethod === PaymentMethod.CASH && change >= 0 && (
             <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/50">
                <p className="text-secondary-500">Rest</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{change.toFixed(2)}</p>
             </div>
        )}

        <button 
          onClick={handleFinalize} 
          disabled={selectedMethod === PaymentMethod.CASH && change < 0}
          className="w-full p-4 text-lg font-bold text-white rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Finalizează Plata
        </button>
      </div>
    </Modal>
  );
};

export default PaymentModal;
