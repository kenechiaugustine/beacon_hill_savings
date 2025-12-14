import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ROUTES } from './routes.enum';

// Layouts
import LandingLayout from '../layout/LandingLayout';
import AppLayout from '../layout/AppLayout';
import AdminLayout from '../layout/AdminLayout';

// Pages
import HomePage from '../pages/Landing/Home';
import ContactPage from '../pages/Landing/Contact';
import AboutPage from '../pages/Landing/About';
import NotFound from '../pages/404';

// App Pages
import LoginPage from '../pages/App/Login';
import RegisterPage from '../pages/App/Register';
import DashboardPage from '../pages/App/Dashboard';
import TransactionsPage from '../pages/App/Transactions';

// Admin Pages
import AdminLoginPage from '../pages/Admin/Login';
import AdminDashboardPage from '../pages/Admin/Dashboard';
import AdminUsersPage from '../pages/Admin/Users';

// Components
import PrivateRoutes from './PrivateRoutes';

export default function AppRouter() {
    return (
        <Router>
            <Routes>
                {/* Landing Routes */}
                <Route element={<LandingLayout />}>
                    <Route path={ROUTES.HOME} element={<HomePage />} />
                    <Route path={ROUTES.CONTACT_US} element={<ContactPage />} />
                    <Route path={ROUTES.ABOUT_US} element={<AboutPage />} />
                </Route>

                {/* Public App Routes */}
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

                {/* Protected App Routes */}
                <Route element={<PrivateRoutes />}>
                    <Route element={<AppLayout />}>
                        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
                        <Route path={ROUTES.TRANSACTIONS} element={<TransactionsPage />} />
                    </Route>
                </Route>

                {/* Admin Routes */}
                <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />

                {/* Protected Admin Routes */}
                <Route element={<PrivateRoutes redirectPath={ROUTES.ADMIN_LOGIN} />}>
                    <Route element={<AdminLayout />}>
                        <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboardPage />} />
                        <Route path={ROUTES.ADMIN_USERS} element={<AdminUsersPage />} />
                    </Route>
                </Route>

                <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
            </Routes>
        </Router>
    );
}
