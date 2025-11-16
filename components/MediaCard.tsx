import React from 'react';
import { MediaItem, MediaType } from '../types';
import { ShareIcon, FilmIcon, ImageIcon, DownloadIcon, EditIcon } from './icons';
import CustomVideoPlayer from './CustomVideoPlayer';

interface MediaCardProps {
  item: MediaItem;
  onShare: (item: MediaItem) => void;
  onEdit: (item: MediaItem) => void;
}

const MediaCard: React.FC<MediaCardProps> = ({ item, onShare, onEdit }) => {
  const isVideo = item.type === MediaType.VIDEO;

  return (
    <div className="group relative aspect-square bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-teal-500/20">
      {isVideo ? (
        <CustomVideoPlayer src={item.url} title={item.title} />
      ) : (
        <img
          src={item.url}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-20">
        <button
          onClick={() => onEdit(item)}
          className="bg-gray-200 text-gray-800 p-3 rounded-full flex items-center justify-center font-semibold transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-white"
          title="Edit"
        >
          <EditIcon className="w-5 h-5" />
        </button>
        <button
          onClick={() => onShare(item)}
          className="bg-teal-500 text-white p-3 rounded-full flex items-center justify-center font-semibold transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-teal-400"
          title="Share"
        >
          <ShareIcon className="w-5 h-5" />
        </button>
        <a
          href={item.url}
          download={item.name}
          className="bg-blue-500 text-white p-3 rounded-full flex items-center justify-center font-semibold transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-blue-400"
          title="Download"
        >
          <DownloadIcon className="w-5 h-5" />
        </a>
      </div>
       <div className="absolute top-2 right-2 bg-black/50 p-1.5 rounded-full backdrop-blur-sm z-10">
        {isVideo ? <FilmIcon className="w-4 h-4 text-white" /> : <ImageIcon className="w-4 h-4 text-white" />}
      </div>
       <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none">
        <p className="font-bold text-sm text-white truncate" title={item.description}>{item.title}</p>
      </div>
    </div>
  );
};

export default MediaCard;