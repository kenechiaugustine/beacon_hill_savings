import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ROUTES } from './routes.enum';
import HomePage from '../pages/Home';
import NotFound from '../pages/404';

export default function AppRouter() {
    return (
        <Router>
            <Routes>
                <Route path={ROUTES.HOME} element={<HomePage />} />
                <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
            </Routes>
        </Router>
    );
}
