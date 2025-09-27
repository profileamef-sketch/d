import React, { useState, useEffect } from 'react';
import Card from '../shared/Card';
import Modal from '../shared/Modal';
import { User, UserRole } from '../../types';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { dbService } from '../../services/dbService'; // Keep for now for sync operation

// A simple hook to manage users state
const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);

    const refreshUsers = () => {
        setUsers(dbService.getUsers());
    }

    useEffect(() => {
        refreshUsers();
    }, []);
    
    const addUser = (user: Omit<User, 'id'>) => {
        dbService.addUser(user);
        refreshUsers();
    }
    
    const updateUser = (user: User) => {
        dbService.updateUser(user);
        refreshUsers();
    }
    
    const deleteUser = (userId: number) => {
        dbService.deleteUser(userId);
        refreshUsers();
    }

    return { users, addUser, updateUser, deleteUser };
}


const UserManagement: React.FC = () => {
    const { users, addUser, updateUser, deleteUser } = useUsers();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState<User | Omit<User, 'id'> | null>(null);


    const handleOpenModal = (user: User | null = null) => {
        setCurrentUser(user || { name: '', role: UserRole.USER });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentUser(null);
    };

    const handleSaveUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentUser) return;

        if ('id' in currentUser) {
            updateUser(currentUser as User);
        } else {
            addUser(currentUser);
        }
        handleCloseModal();
    };
    
    const handleDeleteUser = (userId: number) => {
        if(window.confirm('Sunteți sigur că doriți să ștergeți acest utilizator?')) {
            deleteUser(userId);
        }
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCurrentUser(prev => prev ? {...prev, [name]: value} : null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100">Management Utilizatori</h2>
                <button 
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                    <Plus size={16} /> Adaugă Utilizator
                </button>
            </div>

            <Card>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-secondary-500 dark:text-secondary-400">
                        <thead className="text-xs text-secondary-700 uppercase bg-secondary-50 dark:bg-secondary-700 dark:text-secondary-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">ID</th>
                                <th scope="col" className="px-6 py-3">Nume</th>
                                <th scope="col" className="px-6 py-3">Rol</th>
                                <th scope="col" className="px-6 py-3">Acțiuni</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="bg-white border-b dark:bg-secondary-800 dark:border-secondary-700">
                                    <td className="px-6 py-4">{user.id}</td>
                                    <th scope="row" className="px-6 py-4 font-medium text-secondary-900 whitespace-nowrap dark:text-white">{user.name}</th>
                                    <td className="px-6 py-4 uppercase">{user.role}</td>
                                    <td className="px-6 py-4 flex gap-4">
                                        <button onClick={() => handleOpenModal(user)} className="text-primary-600 hover:text-primary-800"><Edit size={18} /></button>
                                        <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {currentUser && (
                <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={'id' in currentUser ? 'Editare Utilizator' : 'Adăugare Utilizator'}>
                    <form onSubmit={handleSaveUser}>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block mb-1 font-medium">Nume</label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={currentUser.name}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-700 border-secondary-300 dark:border-secondary-600"
                                />
                            </div>
                            <div>
                                <label htmlFor="role" className="block mb-1 font-medium">Rol</label>
                                <select 
                                    id="role"
                                    name="role"
                                    required
                                    value={currentUser.role}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded-lg bg-secondary-50 dark:bg-secondary-700 border-secondary-300 dark:border-secondary-600"
                                >
                                    {Object.values(UserRole).map(role => (
                                        <option key={role} value={role}>{role.toUpperCase()}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end gap-4">
                            <button type="button" onClick={handleCloseModal} className="px-4 py-2 rounded-lg bg-secondary-200 dark:bg-secondary-600 hover:bg-secondary-300 dark:hover:bg-secondary-500">Anulează</button>
                            <button type="submit" className="px-4 py-2 rounded-lg text-white bg-primary-600 hover:bg-primary-700">Salvează</button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default UserManagement;
