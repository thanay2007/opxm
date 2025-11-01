import { motion } from 'framer-motion';

/**
 * SongCard Component
 * 
 * Displays the recognized song with a beautiful card design.
 * Shows album art, song details, and links to Spotify/YouTube.
 * 
 * Uses Framer Motion for smooth entrance animations.
 */

export default function SongCard({ songData }) {
  if (!songData) return null;

  const { title, artist, album, albumArt, spotifyUrl, youtubeUrl, genre, score } = songData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="w-full max-w-md mx-auto glass-enhanced rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 glow"
    >
      {/* Album Art */}
      <div className="relative h-64 overflow-hidden">
        {albumArt ? (
          <motion.img
            src={albumArt}
            alt={`${title} album art`}
            className="w-full h-full object-cover"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <svg className="w-24 h-24 text-white/50" fill="currentColor" viewBox="0 0 20 20">
              <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
            </svg>
          </div>
        )}
        
        {/* Confidence Score Badge */}
        {score && (
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-primary font-bold">{Math.round(score)}% Match</span>
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
          <p className="text-gray-300 text-lg">{artist}</p>
          <p className="text-gray-400 text-sm mt-1">{album}</p>
          {genre && (
            <span className="inline-block mt-2 px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-semibold">
              {genre}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {spotifyUrl && (
            <motion.a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-primary text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
                Spotify
              </span>
            </motion.a>
          )}
          
          {youtubeUrl && (
            <motion.a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-secondary text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YouTube
              </span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
