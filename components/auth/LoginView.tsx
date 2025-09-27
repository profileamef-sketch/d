import React from 'react';
import { User, UserRole } from '../../types';
import { dbService } from '../../services/dbService';
import { User as UserIcon, Shield, Key } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const getRoleIcon = (role: UserRole) => {
    switch (role) {
        case UserRole.ADMIN:
            return <Shield className="text-blue-500" />;
        case UserRole.MASTER:
            return <Key className="text-yellow-500" />;
        case UserRole.USER:
        default:
            return <UserIcon className="text-green-500" />;
    }
}

const LoginView: React.FC = () => {
  const { login } = useAuth();
  const users = dbService.getUsers();

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-100 dark:bg-secondary-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-600 dark:text-primary-400">Bine ai venit!</h1>
            <p className="mt-2 text-secondary-600 dark:text-secondary-400">Selectează utilizatorul pentru a continua</p>
        </div>
        <div className="space-y-4">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => login(user)}
              className="w-full flex items-center p-4 text-left bg-secondary-50 dark:bg-secondary-700 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <div className="p-3 bg-white dark:bg-secondary-800 rounded-full shadow-sm">
                {getRoleIcon(user.role)}
              </div>
              <div className="ml-4">
                <p className="font-semibold text-lg text-secondary-800 dark:text-secondary-200">{user.name}</p>
                <p className="text-sm capitalize text-secondary-500">{user.role}</p>
              </div>
            </button>
          ))}
        </div>
        <div className="text-center text-xs text-secondary-500">
            <p>Parola predefinită pentru recuperare admin: "5566"</p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
