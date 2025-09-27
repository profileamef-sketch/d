import React from 'react';
import { UserRole } from './types';
import AdminDashboard from './components/admin/AdminDashboard';
import POSView from './components/pos/POSView';
import LoginView from './components/auth/LoginView';
import { useAuth } from './hooks/useAuth';

const App: React.FC = () => {
  const { currentUser } = useAuth();

  const renderContent = () => {
    if (!currentUser) {
      return <LoginView />;
    }
    
    if (currentUser.role === UserRole.ADMIN || currentUser.role === UserRole.MASTER) {
      return <AdminDashboard />;
    }

    return <POSView />;
  };

  return (
    <div className="min-h-screen font-sans text-secondary-800 dark:text-secondary-200 bg-secondary-100 dark:bg-secondary-900 transition-colors duration-300">
      {renderContent()}
    </div>
  );
};

export default App;
