import { useGetMeQuery } from '../../../redux/apis/userApi';
import { useDepositMutation, useWithdrawMutation } from '../../../redux/apis/transactionsApi';
import { useState } from 'react';

const DashboardPage = () => {
    const { data: user, isLoading, refetch } = useGetMeQuery();
    const [deposit, { isLoading: isDepositing }] = useDepositMutation();
    const [withdraw, { isLoading: isWithdrawing }] = useWithdrawMutation();
    const [amount, setAmount] = useState('');

    const handleTransaction = async (type: 'deposit' | 'withdraw') => {
        if (!amount) return;
        try {
            if (type === 'deposit') {
                await deposit({ amount: Number(amount) }).unwrap();
            } else {
                await withdraw({ amount: Number(amount) }).unwrap();
            }
            setAmount('');
            refetch(); // Refresh user data to show new balance
        } catch (error) {
            console.error('Transaction failed', error);
        }
    };

    if (isLoading) return <div className="p-4">Loading...</div>;

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold">Welcome back, {user?.full_name}</h1>
                <p className="text-gray-600 dark:text-gray-400">Here's what's happening with your account today.</p>
            </header>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Balance Card */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl">
                    <h3 className="text-lg font-medium opacity-80">Total Balance</h3>
                    <p className="text-4xl font-bold mt-2">${user?.account_balance.toLocaleString()}</p>
                </div>

                {/* Quick Actions */}
                <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                    <div className="flex gap-4 items-end">
                        <div className="flex-grow">
                            <label className="block text-sm font-medium mb-2">Amount</label>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent"
                                placeholder="0.00"
                            />
                        </div>
                        <button
                            onClick={() => handleTransaction('deposit')}
                            disabled={isDepositing || isWithdrawing}
                            className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                            {isDepositing ? '...' : 'Deposit'}
                        </button>
                        <button
                            onClick={() => handleTransaction('withdraw')}
                            disabled={isDepositing || isWithdrawing}
                            className="px-6 py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors disabled:opacity-50"
                        >
                            {isWithdrawing ? '...' : 'Withdraw'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default DashboardPage;
