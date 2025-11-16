import React, { useState, useEffect } from 'react';
import { MediaItem } from '../types';
import { CloseIcon, SaveIcon } from './icons';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  mediaItem: MediaItem;
  onSave: (id: string, newTitle: string, newDescription: string) => void;
}

const EditModal: React.FC<EditModalProps> = ({ isOpen, onClose, mediaItem, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (mediaItem) {
      setTitle(mediaItem.title);
      setDescription(mediaItem.description);
    }
  }, [mediaItem]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(mediaItem.id, title, description);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-lg p-6 relative border border-gray-700 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-white transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-bold text-white mb-4">Edit Media Details</h2>
        
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="edit-title" className="block text-sm font-medium text-gray-300 mb-1">
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-900 text-gray-300 border border-gray-700 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>
          <div>
            <label htmlFor="edit-description" className="block text-sm font-medium text-gray-300 mb-1">
              Description
            </label>
            <textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full bg-gray-900 text-gray-300 border border-gray-700 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2 rounded-md font-semibold text-sm transition-all duration-200 flex items-center justify-center bg-teal-500 text-white hover:bg-teal-400 disabled:bg-gray-600"
              disabled={!title.trim()}
            >
              <SaveIcon className="w-4 h-4 mr-2" />
              Save Changes
            </button>
          </div>
        </form>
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

export default EditModal;
