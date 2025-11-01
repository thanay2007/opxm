import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * FileUpload Component
 * 
 * Beautiful drag-and-drop file upload for audio files
 * Supports: MP3, WAV, M4A, FLAC, OGG
 */

export default function FileUpload({ onFileUpload, isProcessing }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file) => {
    const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/flac', 'audio/ogg'];
    const validExtensions = ['.mp3', '.wav', '.m4a', '.flac', '.ogg'];
    
    const isValidType = validTypes.includes(file.type) || 
                       validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));

    if (isValidType) {
      onFileUpload(file);
    } else {
      alert('Please upload a valid audio file (MP3, WAV, M4A, FLAC, OGG)');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative glass-enhanced rounded-3xl p-8 border-2 border-dashed
          transition-all duration-300 cursor-pointer
          ${isDragging 
            ? 'border-primary bg-primary/10 scale-105' 
            : 'border-white/20 hover:border-primary/50 hover:bg-white/5'
          }
          ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input
          type="file"
          accept="audio/*,.mp3,.wav,.m4a,.flac,.ogg"
          onChange={handleFileInput}
          disabled={isProcessing}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          id="file-upload"
        />

        <div className="flex flex-col items-center gap-4 text-center pointer-events-none">
          {/* Upload Icon */}
          <motion.div
            animate={{ 
              y: isDragging ? -10 : 0,
              scale: isDragging ? 1.1 : 1 
            }}
            className={`
              w-16 h-16 rounded-full flex items-center justify-center
              ${isDragging ? 'bg-primary' : 'bg-gradient-to-br from-primary to-accent'}
            `}
          >
            <svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" 
              />
            </svg>
          </motion.div>

          {/* Text */}
          <div>
            <p className="text-lg font-semibold text-white mb-1">
              {isDragging ? 'Drop your audio file here!' : 'Upload Audio File'}
            </p>
            <p className="text-sm text-gray-400">
              Drag & drop or click to browse
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Supports MP3, WAV, M4A, FLAC, OGG
            </p>
          </div>

          {/* Animated border effect */}
          {isDragging && (
            <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-primary"
              animate={{
                scale: [1, 1.02, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
