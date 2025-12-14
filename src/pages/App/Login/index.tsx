import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLoginWithEmailMutation } from '../../../redux/apis/authApi';
import { setTokenItem, TOKEN_KEY } from '../../../utils/helpers';
import { ROUTES } from '../../../router/routes.enum';

const LoginPage = () => {
    const navigate = useNavigate();
    const [login, { isLoading, error }] = useLoginWithEmailMutation();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await login(formData).unwrap();
            await setTokenItem(TOKEN_KEY.AUTH_TOKEN, response.access_token);
            await setTokenItem(TOKEN_KEY.REFRESH_TOKEN, response.refresh_token);
            navigate(ROUTES.DASHBOARD);
        } catch (err) {
            console.error('Login failed', err);
        }
    };

    const inputClasses = "appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm bg-transparent mb-3";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        Or <Link to={ROUTES.REGISTER} className="font-medium text-blue-600 hover:text-blue-500">create a new account</Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm">
                        <input name="email" type="email" required className={inputClasses} placeholder="Email address" onChange={handleChange} />
                        <input name="password" type="password" required className={inputClasses} placeholder="Password" onChange={handleChange} />
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm text-center">
                            Invalid email or password.
                        </div>
                    )}

                    <button type="submit" disabled={isLoading} className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors">
                        {isLoading ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>
            </div>
        </div>
    );
};
export default LoginPage;
