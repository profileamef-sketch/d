
import React, { useState, useEffect } from 'react';
import Modal from '../shared/Modal';
import { HeldReceipt } from '../../types';
import { dbService } from '../../services/dbService';
import { Trash2, Play } from 'lucide-react';

interface HeldReceiptsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResume: (receiptId: string) => void;
  onDelete: (receiptId: string) => void;
}

const HeldReceiptsModal: React.FC<HeldReceiptsModalProps> = ({ isOpen, onClose, onResume, onDelete }) => {
  const [heldReceipts, setHeldReceipts] = useState<HeldReceipt[]>([]);

  useEffect(() => {
    if (isOpen) {
      setHeldReceipts(dbService.getHeldReceipts().sort((a, b) => b.date.getTime() - a.date.getTime()));
    }
  }, [isOpen, onDelete]);

  const handleDelete = (id: string) => {
      onDelete(id);
      setHeldReceipts(prev => prev.filter(r => r.id !== id));
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Bonuri în Așteptare" className="max-w-3xl">
      {heldReceipts.length === 0 ? (
        <p className="text-center text-secondary-500">Nu există bonuri în așteptare.</p>
      ) : (
        <div className="max-h-[60vh] overflow-y-auto">
          <ul className="space-y-3">
            {heldReceipts.map(receipt => (
              <li key={receipt.id} className="p-4 rounded-lg bg-secondary-50 dark:bg-secondary-700/50 flex items-center justify-between">
                <div>
                  <p className="font-bold">{receipt.name || receipt.id}</p>
                  <p className="text-sm text-secondary-500">
                    {new Date(receipt.date).toLocaleString()} - {receipt.items.length} articole - {receipt.items.reduce((total, item) => total + item.price * item.quantity * (1 - item.discount / 100), 0).toFixed(2)} RON
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onResume(receipt.id)} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">
                    <Play size={16} /> Preluare
                  </button>
                  <button onClick={() => handleDelete(receipt.id)} className="p-2 text-red-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900">
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Modal>
  );
};

export default HeldReceiptsModal;
