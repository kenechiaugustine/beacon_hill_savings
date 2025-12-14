import { Link } from 'react-router-dom';
import { ROUTES } from '../../../router/routes.enum';

const AdminDashboardPage = () => {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-gray-600 dark:text-gray-400">Manage users and system settings.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700">
                    <h3 className="text-xl font-bold mb-4">User Management</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">View all users, check balances, and credit accounts.</p>
                    <Link to={ROUTES.ADMIN_USERS} className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors">
                        Manage Users
                    </Link>
                </div>

                {/* Placeholder for other admin features */}
                <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700 opacity-50">
                    <h3 className="text-xl font-bold mb-4">System Settings</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Configure system parameters (Coming Soon).</p>
                    <button disabled className="px-6 py-3 bg-gray-300 dark:bg-gray-700 text-gray-500 rounded-lg font-bold cursor-not-allowed">
                        Settings
                    </button>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboardPage;
