import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getTokenItem, TOKEN_KEY } from '../utils/helpers';
import { ROUTES } from './routes.enum';

interface PrivateRoutesProps {
    redirectPath?: string;
}

const PrivateRoutes = ({ redirectPath = ROUTES.LOGIN }: PrivateRoutesProps) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const checkAuth = async () => {
            const token = await getTokenItem(TOKEN_KEY.AUTH_TOKEN);
            setIsAuthenticated(!!token);
        };
        checkAuth();
    }, []);

    if (isAuthenticated === null) {
        return <div className="flex h-screen w-full items-center justify-center">Loading...</div>;
    }

    return isAuthenticated ? <Outlet /> : <Navigate to={redirectPath} />;
};

export default PrivateRoutes;
