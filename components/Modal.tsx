import React, { useState, useEffect } from 'react';
import { MediaItem } from '../types';
import { CopyIcon, CheckIcon, CloseIcon, TwitterIcon, FacebookIcon, WhatsAppIcon } from './icons';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  mediaItem: MediaItem;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, mediaItem }) => {
  const [copied, setCopied] = useState(false);
  const shareableLink = `${window.location.origin}/share/${encodeURIComponent(mediaItem.id)}`;
  const shareText = `Check out this media: ${mediaItem.title}`;

  // Social media share URLs
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareableLink)}&text=${encodeURIComponent(shareText)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareableLink)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareableLink)}`;


  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
    }
  }, [isOpen]);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareableLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-md p-6 relative border border-gray-700 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-white transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-bold text-white mb-2">Share Media</h2>
        <p className="text-gray-400 mb-4 text-sm truncate" title={mediaItem.title}>
          {mediaItem.title}
        </p>

        <div className="space-y-2">
          <label htmlFor="share-link" className="text-sm font-medium text-gray-300">
            Shareable Link
          </label>
          <div className="flex items-center space-x-2">
            <input
              id="share-link"
              type="text"
              readOnly
              value={shareableLink}
              className="w-full bg-gray-900 text-gray-300 border border-gray-700 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded-md font-semibold text-sm transition-all duration-200 flex items-center justify-center w-28 h-9
                ${copied
                  ? 'bg-green-600 text-white'
                  : 'bg-teal-500 text-white hover:bg-teal-400'
                }`}
            >
              {copied ? (
                <>
                  <CheckIcon className="w-4 h-4 mr-1.5" />
                  Copied!
                </>
              ) : (
                <>
                  <CopyIcon className="w-4 h-4 mr-1.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm font-medium text-gray-300 mb-3">Or share on social media</p>
          <div className="flex items-center justify-center space-x-4">
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-700 text-white hover:bg-[#1DA1F2] transition-colors"
              title="Share on Twitter"
            >
              <TwitterIcon className="w-6 h-6" />
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-700 text-white hover:bg-[#1877F2] transition-colors"
              title="Share on Facebook"
            >
              <FacebookIcon className="w-6 h-6" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-700 text-white hover:bg-[#25D366] transition-colors"
              title="Share on WhatsApp"
            >
              <WhatsAppIcon className="w-6 h-6" />
            </a>
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-6 text-center">
          Note: This is a frontend demo. The generated link is for illustrative purposes and is not publicly accessible.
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

export default Modal;