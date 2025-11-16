import React from 'react';
import { CameraIcon, SearchIcon, UserIcon, LogoutIcon } from './icons';
import { User, View } from '../types';

interface HeaderProps {
    user: User | null;
    onLoginClick: () => void;
    onLogout: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    onSearchSubmit: () => void;
    onNavigate: (view: View) => void;
    currentView: View;
}

const Header: React.FC<HeaderProps> = ({ user, onLoginClick, onLogout, searchQuery, setSearchQuery, onSearchSubmit, onNavigate, currentView }) => {
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };
  
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <button onClick={() => user && onNavigate('GALLERY')} className="flex items-center space-x-3 flex-shrink-0 disabled:cursor-default" disabled={!user}>
            <CameraIcon className="w-8 h-8 text-teal-400"/>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Vision<span className="text-teal-400">Share</span>
            </h1>
          </button>
          
          {user && currentView === 'GALLERY' && (
            <div className="flex-1 min-w-0 flex justify-center px-4">
              <form onSubmit={handleFormSubmit} className="w-full max-w-md flex">
                  <div className="relative flex-grow">
                      <input
                          type="text"
                          placeholder="Search your media..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-l-full pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent focus:z-10 transition"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <SearchIcon className="w-5 h-5 text-gray-400" />
                      </div>
                  </div>
                  <button
                      type="submit"
                      className="bg-teal-500 hover:bg-teal-400 text-white font-bold py-2 px-6 rounded-r-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 focus:z-10 -ml-px"
                  >
                      Search
                  </button>
              </form>
            </div>
          )}
          
          <div className="flex items-center space-x-4 flex-shrink-0">
            {user ? (
              <>
                <button 
                  onClick={() => onNavigate('PROFILE')} 
                  className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${currentView === 'PROFILE' ? 'bg-teal-500/20 text-teal-300' : 'text-gray-300 hover:bg-gray-700/50'}`}
                  title="View Profile"
                >
                  <UserIcon className="w-6 h-6" />
                  <span className="font-medium hidden sm:block">Welcome, {user.name}</span>
                </button>
                <button onClick={onLogout} className="flex items-center justify-center w-10 h-10 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-full transition" title="Logout">
                  <LogoutIcon className="w-6 h-6" />
                </button>
              </>
            ) : (
              <button
                onClick={onLoginClick}
                className="bg-teal-500 hover:bg-teal-400 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;