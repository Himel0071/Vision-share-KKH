import React, { useState, useEffect } from 'react';
import { CloseIcon, UserIcon, KeyIcon } from './icons';

interface AuthModalProps {
  isOpen: boolean;
  error?: string;
  onClose: () => void;
  onAuth: (username: string, password: string, mode: 'login' | 'register') => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, error, onClose, onAuth }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [localError, setLocalError] = useState<string | undefined>(undefined);

  useEffect(() => {
    // Reset fields and errors when modal opens or when switching between login/register
    if (isOpen) {
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setLocalError(undefined);
    }
  }, [isOpen, isRegistering]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(undefined);

    if (isRegistering && password !== confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    if (username.trim() && password.trim()) {
      onAuth(username.trim(), password.trim(), isRegistering ? 'register' : 'login');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-sm p-8 relative border border-gray-700 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
            <UserIcon className="w-12 h-12 text-teal-400 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-white">
                {isRegistering ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-gray-400 text-sm">
                {isRegistering ? 'Sign up to start sharing.' : 'Sign in to continue.'}
            </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="text-sm font-medium text-gray-300 sr-only">
              Username
            </label>
            <div className="relative">
                <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter a username"
                    className="w-full bg-gray-900 text-gray-300 border border-gray-700 rounded-md pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    required
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon className="w-5 h-5 text-gray-500" />
                </div>
            </div>
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-300 sr-only">
              Password
            </label>
            <div className="relative">
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-gray-900 text-gray-300 border border-gray-700 rounded-md pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    required
                />
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <KeyIcon className="w-5 h-5 text-gray-500" />
                </div>
            </div>
          </div>
          {isRegistering && (
            <div>
              <label htmlFor="confirm-password" className="text-sm font-medium text-gray-300 sr-only">
                Confirm Password
              </label>
              <div className="relative">
                  <input
                      id="confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm your password"
                      className="w-full bg-gray-900 text-gray-300 border border-gray-700 rounded-md pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      required
                  />
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <KeyIcon className="w-5 h-5 text-gray-500" />
                  </div>
              </div>
            </div>
          )}
          {(error || localError) && (
            <p className="text-sm text-red-400 text-center">{error || localError}</p>
          )}
          <button
            type="submit"
            className="w-full bg-teal-500 text-white font-semibold py-3 rounded-md hover:bg-teal-400 transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
            disabled={!username.trim() || !password.trim() || (isRegistering && !confirmPassword.trim())}
          >
            {isRegistering ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => setIsRegistering(!isRegistering)} className="font-medium text-teal-400 hover:underline">
                {isRegistering ? 'Login' : 'Register'}
            </button>
        </p>

      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AuthModal;