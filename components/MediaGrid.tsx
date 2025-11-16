import React from 'react';
import { MediaItem } from '../types';
import MediaCard from './MediaCard';
import { EmptyIcon, SearchIcon } from './icons';

interface MediaGridProps {
  items: MediaItem[];
  onShare: (item: MediaItem) => void;
  onEdit: (item: MediaItem) => void;
  hasItems: boolean; // To know if there are any items at all, pre-filtering
}

const MediaGrid: React.FC<MediaGridProps> = ({ items, onShare, onEdit, hasItems }) => {
  if (items.length === 0) {
    if (hasItems) {
      // There are items, but search filtered them all out
      return (
        <div className="text-center py-16 px-6 bg-gray-800/50 rounded-lg">
          <SearchIcon className="w-16 h-16 mx-auto text-gray-600" />
          <h3 className="mt-4 text-xl font-semibold text-gray-400">No Results Found</h3>
          <p className="mt-1 text-gray-500">Try adjusting your search query.</p>
        </div>
      );
    }
    // No items have been uploaded yet
    return (
      <div className="text-center py-16 px-6 bg-gray-800/50 rounded-lg">
        <EmptyIcon className="w-16 h-16 mx-auto text-gray-600" />
        <h3 className="mt-4 text-xl font-semibold text-gray-400">Your gallery is empty</h3>
        <p className="mt-1 text-gray-500">Upload your first image or video to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {items.map(item => (
        <MediaCard key={item.id} item={item} onShare={onShare} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default MediaGrid;