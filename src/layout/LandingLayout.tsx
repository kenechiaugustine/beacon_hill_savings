import { Outlet, Link } from 'react-router-dom';
import { ROUTES } from '../router/routes.enum';

const LandingLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <header className="p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 sticky top-0 z-50">
                <nav className="container mx-auto flex justify-between items-center">
                    <Link to={ROUTES.HOME} className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        Beacon Hill Bank
                    </Link>
                    <div className="space-x-4 flex items-center">
                        <Link to={ROUTES.HOME} className="hover:text-blue-600 dark:hover:text-blue-400 hidden sm:inline-block">Home</Link>
                        <Link to={ROUTES.ABOUT_US} className="hover:text-blue-600 dark:hover:text-blue-400 hidden sm:inline-block">About</Link>
                        <Link to={ROUTES.CONTACT_US} className="hover:text-blue-600 dark:hover:text-blue-400 hidden sm:inline-block">Contact</Link>
                        <Link to={ROUTES.LOGIN} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            Login
                        </Link>
                    </div>
                </nav>
            </header>
            <main className="flex-grow container mx-auto p-4">
                <Outlet />
            </main>
            <footer className="p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Beacon Hill Bank. All rights reserved.
            </footer>
        </div>
    );
};

export default LandingLayout;
