
import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface FileUploadProps {
  onFilesSelected: (files: FileList) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesSelected }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onFilesSelected(event.target.files);
      // Reset input value to allow re-uploading the same file
      event.target.value = '';
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div
      className="border-2 border-dashed border-gray-600 rounded-xl p-8 sm:p-12 text-center cursor-pointer hover:border-teal-400 hover:bg-gray-800/50 transition-all duration-300"
      onClick={handleClick}
    >
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        multiple
        accept="image/*,video/*"
      />
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="bg-gray-700 p-4 rounded-full">
            <UploadIcon className="w-8 h-8 text-teal-400" />
        </div>
        <p className="text-lg font-semibold text-gray-300">
          Click to upload images or videos
        </p>
        <p className="text-sm text-gray-500">
          Or drag and drop files here
        </p>
      </div>
    </div>
  );
};

export default FileUpload;
