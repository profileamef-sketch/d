import React, { useState } from 'react';
import { BarChart2, Package, History, Settings as SettingsIcon, Users, LayoutDashboard, LogOut } from 'lucide-react';
import DashboardHome from './DashboardHome';
import StockManagement from './StockManagement';
import SalesReports from './SalesReports';
import UserManagement from './UserManagement';
import ReceiptHistory from './ReceiptHistory';
import Settings from './Settings';
import { useAuth } from '../../hooks/useAuth';

type AdminView = 'dashboard' | 'stock' | 'reports' | 'history' | 'users' | 'settings';

const AdminDashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardHome />;
      case 'stock':
        return <StockManagement />;
      case 'reports':
        return <SalesReports />;
      case 'history':
        return <ReceiptHistory />;
      case 'users':
        return <UserManagement />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardHome />;
    }
  };
  
  const NavItem = ({ icon, label, view, activeView, setView }: {icon: React.ReactNode, label: string, view: AdminView, activeView: AdminView, setView: (view: AdminView) => void}) => (
    <button
        onClick={() => setView(view)}
        className={`flex items-center w-full px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
            activeView === view
            ? 'bg-primary-600 text-white'
            : 'text-secondary-600 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-secondary-800'
        }`}
        >
        {icon}
        <span className="ml-3">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-secondary-100 dark:bg-secondary-950">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-secondary-900 shadow-lg flex flex-col">
        <div className="h-16 flex items-center justify-center border-b border-secondary-200 dark:border-secondary-800">
            <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400">Admin</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
            <NavItem icon={<LayoutDashboard size={20}/>} label="Dashboard Zilnic" view="dashboard" activeView={currentView} setView={setCurrentView} />
            <NavItem icon={<Package size={20}/>} label="Management Stoc" view="stock" activeView={currentView} setView={setCurrentView} />
            <NavItem icon={<BarChart2 size={20}/>} label="Rapoarte Vânzări" view="reports" activeView={currentView} setView={setCurrentView} />
            <NavItem icon={<History size={20}/>} label="Istoric Bonuri" view="history" activeView={currentView} setView={setCurrentView} />
            <NavItem icon={<Users size={20}/>} label="Utilizatori" view="users" activeView={currentView} setView={setCurrentView} />
            <NavItem icon={<SettingsIcon size={20}/>} label="Setări" view="settings" activeView={currentView} setView={setCurrentView} />
        </nav>
        <div className="p-4 border-t border-secondary-200 dark:border-secondary-800">
             <p className="text-sm text-secondary-600 dark:text-secondary-400">Autentificat ca:</p>
             <p className="font-semibold">{currentUser?.name}</p>
             <button onClick={logout} className="w-full mt-4 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900 rounded-md hover:bg-red-200 dark:hover:bg-red-800">
                <LogOut size={16} />
                Deconectare
            </button>
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default AdminDashboard;
