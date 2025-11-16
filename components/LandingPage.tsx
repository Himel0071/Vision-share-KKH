import React from 'react';
import { CameraIcon } from './icons';

interface LandingPageProps {
    onLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
    return (
        <div className="text-center py-16 px-6 bg-gray-800/50 rounded-lg flex flex-col items-center">
            <CameraIcon className="w-20 h-20 text-teal-400" />
            <h2 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
                Welcome to VisionShare
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-gray-400">
                Your personal hub for images and videos. Upload, manage, and share your media securely.
            </p>
            <div className="mt-8">
                <button
                    onClick={onLoginClick}
                    className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-teal-500 hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-teal-500 transition-transform transform hover:scale-105"
                >
                    Get Started - Login or Register
                </button>
            </div>
        </div>
    );
};

export default LandingPage;
