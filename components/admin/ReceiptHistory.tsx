import React, { useState, useMemo } from 'react';
import Card from '../shared/Card';
import Modal from '../shared/Modal';
import { dbService } from '../../services/dbService';
import { Transaction, ReceiptItem } from '../../types';
import { Search, Printer } from 'lucide-react';

const ReceiptHistory: React.FC = () => {
    const today = new Date().toISOString().split('T')[0];
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const lastMonthStr = lastMonth.toISOString().split('T')[0];

    const [transactions] = useState<Transaction[]>(() => dbService.getTransactions().sort((a, b) => b.date.getTime() - a.date.getTime()));
    const [searchTerm, setSearchTerm] = useState('');
    const [startDate, setStartDate] = useState(lastMonthStr);
    const [endDate, setEndDate] = useState(today);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

    const filteredTransactions = useMemo(() => {
        const start = new Date(startDate);
        start.setHours(0,0,0,0);
        const end = new Date(endDate);
        end.setHours(23,59,59,999);
        
        return transactions
            .filter(t => {
                if (!startDate || !endDate) return true;
                const tDate = new Date(t.date);
                return tDate >= start && tDate <= end;
            })
            .filter(t => t.id.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [transactions, searchTerm, startDate, endDate]);
    
    const handlePrint = () => {
        window.print();
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-secondary-900 dark:text-secondary-100">Istoric Bonuri</h2>
            
            <Card>
                <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400" size={20} />
                        <input
                            type="text"
                            placeholder="Caută după ID bon..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>
                    <div className="flex items-center gap-2 md:gap-4 flex-wrap">
                        <input 
                            type="date" 
                            value={startDate}
                            onChange={e => setStartDate(e.target.value)}
                            className="p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"
                        />
                        <span className="hidden md:inline">-</span>
                        <input 
                            type="date" 
                            value={endDate}
                            onChange={e => setEndDate(e.target.value)}
                            className="p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto max-h-[65vh]">
                    <table className="w-full text-sm text-left text-secondary-500 dark:text-secondary-400">
                        <thead className="text-xs text-secondary-700 uppercase bg-secondary-50 dark:bg-secondary-700 dark:text-secondary-400 sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3">ID Bon</th>
                                <th scope="col" className="px-6 py-3">Data & Ora</th>
                                <th scope="col" className="px-6 py-3">Total</th>
                                <th scope="col" className="px-6 py-3">Metodă Plată</th>
                                <th scope="col" className="px-6 py-3">Acțiuni</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((t) => (
                                <tr key={t.id} className="bg-white border-b dark:bg-secondary-800 dark:border-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-700/50">
                                    <td className="px-6 py-4 font-mono">{t.id}</td>
                                    <td className="px-6 py-4">{new Date(t.date).toLocaleString()}</td>
                                    <td className="px-6 py-4 font-semibold">{t.total.toFixed(2)} RON</td>
                                    <td className="px-6 py-4">{t.paymentMethod}</td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => setSelectedTransaction(t)} className="font-medium text-primary-600 dark:text-primary-500 hover:underline">
                                            Detalii
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {selectedTransaction && (
                <Modal isOpen={!!selectedTransaction} onClose={() => setSelectedTransaction(null)} title={`Detalii Bon: ${selectedTransaction.id}`}>
                    <div className="printable-content">
                        <div className="text-center mb-4">
                            <h3 className="text-lg font-bold">BON FISCAL</h3>
                            <p className="text-sm text-secondary-500">{new Date(selectedTransaction.date).toLocaleString()}</p>
                        </div>
                        <div className="border-t border-b border-dashed border-secondary-300 dark:border-secondary-700 py-2 my-2">
                           {selectedTransaction.items.map((item: ReceiptItem) => (
                               <div key={item.id} className="flex justify-between text-sm mb-1">
                                   <div>
                                       <p>{item.name}</p>
                                       <p className="text-xs text-secondary-500 ml-2">{item.quantity} {item.unit} x {item.price.toFixed(2)} {item.discount > 0 ? `(-${item.discount}%)` : ''}</p>
                                   </div>
                                   <p className="font-mono">{((item.price * item.quantity) * (1 - item.discount / 100)).toFixed(2)}</p>
                               </div>
                           ))}
                        </div>
                         <div className="space-y-1 mt-4">
                             <div className="flex justify-between font-bold text-lg">
                                 <span>TOTAL:</span>
                                 <span>{selectedTransaction.total.toFixed(2)} RON</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                 <span>Metodă plată:</span>
                                 <span>{selectedTransaction.paymentMethod}</span>
                             </div>
                         </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-4 non-printable">
                         <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary-200 dark:bg-secondary-600 hover:bg-secondary-300 dark:hover:bg-secondary-500">
                             <Printer size={16} /> Relistează
                         </button>
                         <button type="button" onClick={() => setSelectedTransaction(null)} className="px-4 py-2 rounded-lg text-white bg-primary-600 hover:bg-primary-700">Închide</button>
                    </div>
                     <style>{`
                        @media print {
                            body * {
                                visibility: hidden;
                            }
                            .printable-content, .printable-content * {
                                visibility: visible;
                            }
                            .printable-content {
                                position: absolute;
                                left: 0;
                                top: 0;
                                width: 100%;
                            }
                            .non-printable {
                                display: none;
                            }
                        }
                    `}</style>
                </Modal>
            )}
        </div>
    );
};

export default ReceiptHistory;
