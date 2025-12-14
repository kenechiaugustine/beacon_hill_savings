import React from 'react';

const NotFound: React.FC = () => {
    return (
        <div className="text-center mt-[50px]">
            <h1 className="text-4xl text-red-600">404 - Page Not Found</h1>
            <p className="text-base text-white-800">Sorry, the page you are looking for does not exist.</p>
        </div>
    );
};

export default NotFound;
