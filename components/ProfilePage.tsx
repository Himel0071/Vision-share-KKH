import React, { useMemo } from 'react';
import { User, HistoryItem, MediaItem, MediaType } from '../types';
import { UserIcon, FilmIcon, ImageIcon, HistoryIcon, UploadIcon, EyeIcon } from './icons';
import { formatDistanceToNow } from '../utils/time';

interface ProfilePageProps {
  user: User;
  history: HistoryItem[];
  mediaItems: MediaItem[];
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: number | string }> = ({ icon, label, value }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg flex items-center space-x-4">
    <div className="bg-gray-700 p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

const HistoryEvent: React.FC<{ item: HistoryItem }> = ({ item }) => {
    const icon = item.action === 'upload' 
        ? <UploadIcon className="w-5 h-5 text-teal-400" /> 
        : <EyeIcon className="w-5 h-5 text-sky-400" />;

    const actionText = item.action === 'upload' ? 'Uploaded' : 'Viewed';
    
    return (
        <li className="flex items-center space-x-4 p-4 hover:bg-gray-800/50 rounded-lg transition-colors">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                {icon}
            </div>
            <div className="flex-grow">
                <p className="font-medium text-gray-200">
                    {actionText} <span className="font-bold text-white truncate">{item.mediaTitle}</span>
                </p>
            </div>
            <p className="text-sm text-gray-500 flex-shrink-0">
                {formatDistanceToNow(new Date(item.timestamp))}
            </p>
        </li>
    );
};


const ProfilePage: React.FC<ProfilePageProps> = ({ user, history, mediaItems }) => {
  const stats = useMemo(() => {
    const totalUploads = mediaItems.length;
    const imageCount = mediaItems.filter(item => item.type === MediaType.IMAGE).length;
    const videoCount = mediaItems.filter(item => item.type === MediaType.VIDEO).length;
    return { totalUploads, imageCount, videoCount };
  }, [mediaItems]);

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="p-2 bg-gray-700 rounded-full">
            <UserIcon className="w-20 h-20 text-teal-400" />
        </div>
        <div>
            <h1 className="text-4xl font-extrabold text-white text-center sm:text-left">
                {user.name}'s Profile
            </h1>
            <p className="text-lg text-gray-400 mt-1 text-center sm:text-left">
                Here's a summary of your activity.
            </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
            icon={<UploadIcon className="w-6 h-6 text-teal-300" />} 
            label="Total Uploads" 
            value={stats.totalUploads} 
        />
        <StatCard 
            icon={<ImageIcon className="w-6 h-6 text-blue-300" />} 
            label="Images" 
            value={stats.imageCount} 
        />
        <StatCard 
            icon={<FilmIcon className="w-6 h-6 text-purple-300" />} 
            label="Videos" 
            value={stats.videoCount} 
        />
      </div>

      {/* History Section */}
      <div>
        <div className="flex items-center space-x-3 mb-4">
            <HistoryIcon className="w-7 h-7 text-gray-400" />
            <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
        </div>
        <div className="bg-gray-800/50 rounded-lg border border-gray-700">
            {history.length > 0 ? (
                <ul className="divide-y divide-gray-700">
                    {history.slice(0, 10).map(item => ( // Show latest 10 items
                        <HistoryEvent key={item.id} item={item} />
                    ))}
                </ul>
            ) : (
                <div className="p-8 text-center text-gray-500">
                    <p>No activity recorded yet. Upload or view some media!</p>
                </div>
            )}
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;