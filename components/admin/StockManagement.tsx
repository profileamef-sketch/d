
import React, { useState, useMemo } from 'react';
import Card from '../shared/Card';
import { dbService } from '../../services/dbService';
import { Product, StockStatus } from '../../types';
import { Upload, Download, Search } from 'lucide-react';

const StockManagement: React.FC = () => {
    const [products, setProducts] = useState<Product[]>(() => dbService.getProducts());
    const [filter, setFilter] = useState<StockStatus | 'all'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNegative, setShowNegative] = useState(true);

    const filteredProducts = useMemo(() => {
        return products
            .filter(p => {
                if (!showNegative && p.stock < 0) return false;
                const status = p.stock > 0 ? StockStatus.Positive : p.stock === 0 ? StockStatus.Zero : StockStatus.Negative;
                return filter === 'all' || filter === status;
            })
            .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.code.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [products, filter, searchTerm, showNegative]);

    const getStockRowClass = (stock: number) => {
        if (stock > 0) return 'bg-green-50 dark:bg-green-900/30';
        if (stock === 0) return 'bg-white dark:bg-secondary-800';
        return 'bg-red-50 dark:bg-red-900/30';
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100">Management Stoc</h2>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600">
                        <Upload size={16} /> Import CSV
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-secondary-200 dark:bg-secondary-700 hover:bg-secondary-300 dark:hover:bg-secondary-600">
                        <Download size={16} /> Export CSV
                    </button>
                </div>
            </div>

            <Card>
                <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400" size={20} />
                        <input
                            type="text"
                            placeholder="Caută produs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value as StockStatus | 'all')}
                            className="p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-800 border-secondary-300 dark:border-secondary-700"
                        >
                            <option value="all">Toate stocurile</option>
                            <option value={StockStatus.Positive}>Stoc Pozitiv</option>
                            <option value={StockStatus.Zero}>Stoc Zero</option>
                            <option value={StockStatus.Negative}>Stoc Negativ</option>
                        </select>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={showNegative}
                                onChange={(e) => setShowNegative(e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                            />
                            Afișează stoc negativ
                        </label>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-secondary-500 dark:text-secondary-400">
                        <thead className="text-xs text-secondary-700 uppercase bg-secondary-50 dark:bg-secondary-700 dark:text-secondary-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Cod</th>
                                <th scope="col" className="px-6 py-3">Denumire Produs</th>
                                <th scope="col" className="px-6 py-3">Preț</th>
                                <th scope="col" className="px-6 py-3">Stoc Curent</th>
                                <th scope="col" className="px-6 py-3">Unitate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map((p) => (
                                <tr key={p.id} className={`border-b dark:border-secondary-700 ${getStockRowClass(p.stock)}`}>
                                    <td className="px-6 py-4">{p.code}</td>
                                    <th scope="row" className="px-6 py-4 font-medium text-secondary-900 whitespace-nowrap dark:text-white">{p.name}</th>
                                    <td className="px-6 py-4">{p.price.toFixed(2)} RON</td>
                                    <td className="px-6 py-4 font-bold">{p.stock}</td>
                                    <td className="px-6 py-4">{p.unit}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default StockManagement;
