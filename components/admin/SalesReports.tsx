
import React, { useState, useMemo } from 'react';
import Card from '../shared/Card';
import { dbService } from '../../services/dbService';
import { Transaction } from '../../types';
import { DollarSign, ShoppingCart, List } from 'lucide-react';

const SalesReports: React.FC = () => {
    const today = new Date();
    const lastWeek = new Date();
    lastWeek.setDate(today.getDate() - 7);

    const [startDate, setStartDate] = useState(lastWeek.toISOString().split('T')[0]);
    const [endDate, setEndDate] = useState(today.toISOString().split('T')[0]);

    const transactions = useMemo(() => dbService.getTransactions(), []);

    const filteredTransactions = useMemo(() => {
        const start = new Date(startDate);
        start.setHours(0,0,0,0);
        const end = new Date(endDate);
        end.setHours(23,59,59,999);
        return transactions.filter(t => {
            const tDate = new Date(t.date);
            return tDate >= start && tDate <= end;
        });
    }, [transactions, startDate, endDate]);

    const reportData = useMemo(() => {
        const totalRevenue = filteredTransactions.reduce((sum, t) => sum + t.total, 0);
        const itemsSold = filteredTransactions.reduce((sum, t) => sum + t.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
        const transactionCount = filteredTransactions.length;
        return { totalRevenue, itemsSold, transactionCount };
    }, [filteredTransactions]);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-secondary-900 dark:text-secondary-100">Rapoarte Vânzări</h2>
            <Card>
                <div className="flex items-center gap-4 mb-6">
                    <div>
                        <label htmlFor="start-date" className="text-sm font-medium">Data început:</label>
                        <input 
                            type="date" 
                            id="start-date"
                            value={startDate}
                            onChange={e => setStartDate(e.target.value)}
                            className="p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"
                        />
                    </div>
                     <div>
                        <label htmlFor="end-date" className="text-sm font-medium">Data sfârșit:</label>
                        <input 
                            type="date" 
                            id="end-date"
                            value={endDate}
                            onChange={e => setEndDate(e.target.value)}
                            className="p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"
                        />
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                     <div className="p-6 rounded-lg bg-primary-50 dark:bg-primary-900/50 flex items-center gap-4">
                        <DollarSign className="text-primary-600 dark:text-primary-400" size={32}/>
                        <div>
                            <p className="text-sm text-secondary-500">Venit Total</p>
                            <p className="text-2xl font-bold">{reportData.totalRevenue.toFixed(2)} RON</p>
                        </div>
                     </div>
                     <div className="p-6 rounded-lg bg-green-50 dark:bg-green-900/50 flex items-center gap-4">
                        <ShoppingCart className="text-green-600 dark:text-green-400" size={32}/>
                        <div>
                            <p className="text-sm text-secondary-500">Articole Vândute</p>
                            <p className="text-2xl font-bold">{reportData.itemsSold}</p>
                        </div>
                     </div>
                     <div className="p-6 rounded-lg bg-blue-50 dark:bg-blue-900/50 flex items-center gap-4">
                        <List className="text-blue-600 dark:text-blue-400" size={32}/>
                        <div>
                            <p className="text-sm text-secondary-500">Număr Tranzacții</p>
                            <p className="text-2xl font-bold">{reportData.transactionCount}</p>
                        </div>
                     </div>
                </div>

                <h3 className="text-lg font-semibold mb-4">Detalii Tranzacții</h3>
                <div className="overflow-x-auto max-h-96">
                    <table className="w-full text-sm text-left text-secondary-500 dark:text-secondary-400">
                        <thead className="text-xs text-secondary-700 uppercase bg-secondary-50 dark:bg-secondary-700 dark:text-secondary-400 sticky top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3">ID</th>
                                <th scope="col" className="px-6 py-3">Data</th>
                                <th scope="col" className="px-6 py-3">Nr. Articole</th>
                                <th scope="col" className="px-6 py-3">Total</th>
                                <th scope="col" className="px-6 py-3">Metodă plată</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((t) => (
                                <tr key={t.id} className="bg-white border-b dark:bg-secondary-800 dark:border-secondary-700">
                                    <td className="px-6 py-4">{t.id}</td>
                                    <td className="px-6 py-4">{new Date(t.date).toLocaleString()}</td>
                                    <td className="px-6 py-4">{t.items.length}</td>
                                    <td className="px-6 py-4 font-semibold">{t.total.toFixed(2)} RON</td>
                                    <td className="px-6 py-4">{t.paymentMethod}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default SalesReports;
