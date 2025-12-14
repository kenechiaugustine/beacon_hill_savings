const AboutPage = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-12 py-12">
            <section className="text-center space-y-6">
                <h1 className="text-4xl font-bold">About Beacon Hill Bank</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Empowering your financial journey with innovation and trust.
                </p>
            </section>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold">Our Mission</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        At Beacon Hill Bank, we believe that banking should be simple, transparent, and accessible to everyone.
                        We are dedicated to providing cutting-edge financial solutions that help you achieve your goals.
                    </p>
                </div>
                <div className="h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg flex items-center justify-center text-white text-9xl font-bold opacity-20">
                    BHB
                </div>
            </div>
        </div>
    );
};
export default AboutPage;
