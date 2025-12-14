import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../../../redux/apis/authApi';
import { setTokenItem, TOKEN_KEY } from '../../../utils/helpers';
import { ROUTES } from '../../../router/routes.enum';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [registerUser, { isLoading, error }] = useRegisterUserMutation();
    const [formData, setFormData] = useState({
        email: '',
        full_name: '',
        phone: '',
        password: '',
        full_address: '',
        street: '',
        city: '',
        state: '',
        country: '',
        zip_code: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await registerUser(formData).unwrap();
            await setTokenItem(TOKEN_KEY.AUTH_TOKEN, response.access_token);
            await setTokenItem(TOKEN_KEY.REFRESH_TOKEN, response.refresh_token);
            navigate(ROUTES.DASHBOARD);
        } catch (err) {
            console.error('Registration failed', err);
        }
    };

    const inputClasses = "appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm bg-transparent mb-3";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
                        Create your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        Or <Link to={ROUTES.LOGIN} className="font-medium text-blue-600 hover:text-blue-500">sign in to your existing account</Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm">
                        <input name="full_name" type="text" required className={inputClasses} placeholder="Full Name" onChange={handleChange} />
                        <input name="email" type="email" required className={inputClasses} placeholder="Email address" onChange={handleChange} />
                        <input name="phone" type="tel" required className={inputClasses} placeholder="Phone Number" onChange={handleChange} />
                        <input name="password" type="password" required className={inputClasses} placeholder="Password" onChange={handleChange} />

                        <div className="grid grid-cols-2 gap-2">
                            <input name="street" type="text" required className={inputClasses} placeholder="Street" onChange={handleChange} />
                            <input name="city" type="text" required className={inputClasses} placeholder="City" onChange={handleChange} />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <input name="state" type="text" required className={inputClasses} placeholder="State" onChange={handleChange} />
                            <input name="country" type="text" required className={inputClasses} placeholder="Country" onChange={handleChange} />
                        </div>
                        <input name="zip_code" type="text" required className={inputClasses} placeholder="Zip Code" onChange={handleChange} />
                        <input name="full_address" type="text" required className={inputClasses} placeholder="Full Address" onChange={handleChange} />
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm text-center">
                            Registration failed. Please try again.
                        </div>
                    )}

                    <button type="submit" disabled={isLoading} className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors">
                        {isLoading ? 'Creating Account...' : 'Sign up'}
                    </button>
                </form>
            </div>
        </div>
    );
};
export default RegisterPage;
