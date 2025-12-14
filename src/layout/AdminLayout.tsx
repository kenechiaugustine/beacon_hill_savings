import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../router/routes.enum';
import { clearTokenItem, TOKEN_KEY } from '../utils/helpers';

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await clearTokenItem(TOKEN_KEY.AUTH_TOKEN);
        await clearTokenItem(TOKEN_KEY.REFRESH_TOKEN);
        navigate(ROUTES.ADMIN_LOGIN);
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <aside className="w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 hidden md:flex flex-col">
                <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                    <Link to={ROUTES.ADMIN_DASHBOARD} className="text-xl font-bold text-purple-600 dark:text-purple-400">
                        BHB Admin
                    </Link>
                </div>
                <nav className="flex-grow p-4 space-y-2">
                    <Link to={ROUTES.ADMIN_DASHBOARD} className="block px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Dashboard</Link>
                    <Link to={ROUTES.ADMIN_USERS} className="block px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Users</Link>
                </nav>
                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        Logout
                    </button>
                </div>
            </aside>
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <header className="md:hidden p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex justify-between items-center">
                    <Link to={ROUTES.ADMIN_DASHBOARD} className="text-xl font-bold text-purple-600 dark:text-purple-400">BHB Admin</Link>
                    <button onClick={handleLogout} className="text-red-600">Logout</button>
                </header>
                <main className="flex-grow p-6 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
