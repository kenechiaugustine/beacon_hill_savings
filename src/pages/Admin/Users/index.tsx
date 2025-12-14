import { useState } from 'react';
import { useGetUsersQuery, useCreditUserMutation } from '../../../redux/apis/adminApi';

const AdminUsersPage = () => {
    const { data, isLoading, refetch } = useGetUsersQuery({ page: 1, limit: 100 });
    const [creditUser, { isLoading: isCrediting }] = useCreditUserMutation();
    const [selectedUser, setSelectedUser] = useState<string | null>(null);
    const [amount, setAmount] = useState('');

    const handleCredit = async (userId: string) => {
        if (!amount) return;
        try {
            await creditUser({ user_id: userId, amount: Number(amount), description: 'Admin Credit' }).unwrap();
            setAmount('');
            setSelectedUser(null);
            refetch();
            alert('User credited successfully');
        } catch (error) {
            console.error('Credit failed', error);
            alert('Failed to credit user');
        }
    };

    if (isLoading) return <div className="p-4">Loading...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">User Management</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50">
                            <tr>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Name</th>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Email</th>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Balance</th>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {data?.users?.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="p-4 font-medium">{user.full_name}</td>
                                    <td className="p-4 text-gray-600 dark:text-gray-300">{user.email}</td>
                                    <td className="p-4 font-bold">${user.account_balance.toLocaleString()}</td>
                                    <td className="p-4">
                                        {selectedUser === user.id ? (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    value={amount}
                                                    onChange={(e) => setAmount(e.target.value)}
                                                    className="w-24 p-1 rounded border border-gray-300 dark:border-gray-600 bg-transparent text-sm"
                                                    placeholder="Amount"
                                                />
                                                <button
                                                    onClick={() => handleCredit(user.id)}
                                                    disabled={isCrediting}
                                                    className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                                                >
                                                    Confirm
                                                </button>
                                                <button
                                                    onClick={() => setSelectedUser(null)}
                                                    className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded text-sm hover:bg-gray-400"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setSelectedUser(user.id)}
                                                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                                            >
                                                Credit Account
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default AdminUsersPage;
