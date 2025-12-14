import { useGetTransactionsQuery } from '../../../redux/apis/transactionsApi';

const TransactionsPage = () => {
    const { data: transactions, isLoading } = useGetTransactionsQuery({});

    if (isLoading) return <div className="p-4">Loading...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Transactions</h1>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50">
                            <tr>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Type</th>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Amount</th>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
                                <th className="p-4 font-medium text-gray-500 dark:text-gray-400">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {transactions?.map((tx) => (
                                <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                            ${tx.transaction_type === 'deposit' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}
                                        `}>
                                            {tx.transaction_type}
                                        </span>
                                    </td>
                                    <td className={`p-4 font-medium ${tx.transaction_type === 'deposit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                        {tx.transaction_type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString()}
                                    </td>
                                    <td className="p-4">
                                        <span className="text-gray-600 dark:text-gray-300">{tx.status}</span>
                                    </td>
                                    <td className="p-4 text-gray-500 dark:text-gray-400 text-sm">
                                        {new Date(tx.created_at).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                            {transactions?.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-500">No transactions found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default TransactionsPage;
