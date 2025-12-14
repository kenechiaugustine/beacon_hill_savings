import { Link } from 'react-router-dom';
import { ROUTES } from '../../../router/routes.enum';

const HomePage: React.FC = () => {
    return (
        <div className="space-y-16 py-8">
            {/* Hero Section */}
            <section className="text-center space-y-6">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                    Banking Reimagined.
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Experience the future of banking with Beacon Hill. Secure, fast, and designed for you.
                </p>
                <div className="flex justify-center gap-4">
                    <Link to={ROUTES.REGISTER} className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-transform hover:scale-105 shadow-lg">
                        Get Started
                    </Link>
                    <Link to={ROUTES.ABOUT_US} className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-transform hover:scale-105 shadow-sm">
                        Learn More
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="grid md:grid-cols-3 gap-8">
                {[
                    { title: 'Secure', desc: 'Bank with confidence using our state-of-the-art security systems.', icon: '🔒' },
                    { title: 'Fast', desc: 'Instant transfers and real-time updates on all your transactions.', icon: '⚡' },
                    { title: 'Global', desc: 'Access your money from anywhere in the world, anytime.', icon: '🌍' },
                ].map((feature, idx) => (
                    <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-shadow">
                        <div className="text-4xl mb-4">{feature.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default HomePage;
