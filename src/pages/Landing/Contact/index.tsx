const ContactPage = () => {
    return (
        <div className="max-w-2xl mx-auto space-y-8 py-12">
            <h1 className="text-4xl font-bold text-center">Contact Us</h1>
            <p className="text-center text-gray-600 dark:text-gray-400">
                We are here to help. Reach out to us for any inquiries.
            </p>
            <form className="space-y-6 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
                <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent" placeholder="Your Name" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent" placeholder="your@email.com" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent h-32" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors">
                    Send Message
                </button>
            </form>
        </div>
    );
};
export default ContactPage;
