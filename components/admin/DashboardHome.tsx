
import React, { useMemo } from 'react';
import Card from '../shared/Card';
import { dbService } from '../../services/dbService';
import { DollarSign, Hash, CreditCard } from 'lucide-react';
import { PaymentMethod } from '../../types';

const DashboardHome: React.FC = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dailyTransactions = useMemo(() => dbService.getTransactions().filter(t => new Date(t.date) >= today), [today]);

    const totalSales = useMemo(() => dailyTransactions.reduce((sum, t) => sum + t.total, 0), [dailyTransactions]);
    const numTransactions = dailyTransactions.length;
    
    const salesByPaymentMethod = useMemo(() => {
        return dailyTransactions.reduce((acc, t) => {
            acc[t.paymentMethod] = (acc[t.paymentMethod] || 0) + t.total;
            return acc;
        }, {} as Record<PaymentMethod, number>);
    }, [dailyTransactions]);

  const InfoCard = ({ icon, title, value, colorClass }: { icon: React.ReactNode, title: string, value: string, colorClass: string }) => (
      <Card className="flex items-center p-4">
        <div className={`p-3 rounded-full mr-4 ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-secondary-500 dark:text-secondary-400">{title}</p>
            <p className="text-2xl font-bold text-secondary-800 dark:text-secondary-200">{value}</p>
        </div>
      </Card>
  );

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-secondary-900 dark:text-secondary-100">Dashboard Zilnic</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InfoCard 
            icon={<DollarSign className="text-white" />} 
            title="Sold Total Zi" 
            value={`${totalSales.toFixed(2)} RON`} 
            colorClass="bg-green-500"
        />
        <InfoCard 
            icon={<Hash className="text-white" />} 
            title="Număr Tranzacții" 
            value={numTransactions.toString()} 
            colorClass="bg-blue-500"
        />
        <InfoCard 
            icon={<CreditCard className="text-white" />} 
            title="Total Card" 
            value={`${(salesByPaymentMethod[PaymentMethod.CARD] || 0).toFixed(2)} RON`} 
            colorClass="bg-yellow-500"
        />
         <InfoCard 
            icon={<DollarSign className="text-white" />} 
            title="Total Numerar" 
            value={`${(salesByPaymentMethod[PaymentMethod.CASH] || 0).toFixed(2)} RON`} 
            colorClass="bg-purple-500"
        />
      </div>

       <div className="mt-8">
            <Card title="Tranzacții Recente">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-secondary-500 dark:text-secondary-400">
                        <thead className="text-xs text-secondary-700 uppercase bg-secondary-50 dark:bg-secondary-700 dark:text-secondary-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">ID Tranzacție</th>
                                <th scope="col" className="px-6 py-3">Data</th>
                                <th scope="col" className="px-6 py-3">Total</th>
                                <th scope="col" className="px-6 py-3">Metodă plată</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dailyTransactions.slice(0, 5).map((t) => (
                                <tr key={t.id} className="bg-white border-b dark:bg-secondary-800 dark:border-secondary-700">
                                    <th scope="row" className="px-6 py-4 font-medium text-secondary-900 whitespace-nowrap dark:text-white">{t.id}</th>
                                    <td className="px-6 py-4">{new Date(t.date).toLocaleTimeString()}</td>
                                    <td className="px-6 py-4">{t.total.toFixed(2)} RON</td>
                                    <td className="px-6 py-4">{t.paymentMethod}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    </div>
  );
};

export default DashboardHome;
