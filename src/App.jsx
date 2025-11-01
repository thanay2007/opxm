import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BackgroundBeamsWithCollision } from './components/BackgroundBeams';
import { HoverBorderGradient } from './components/HoverBorderGradient';
import { BackgroundGradient } from './components/BackgroundGradient';
import { Card, CardTitle, CardDescription } from './components/CardHoverEffect';
import OpiumBackground from './components/OpiumBackground';
import Logo from './components/Logo';
import AudioVisualizer from './components/AudioVisualizer';
import FileUpload from './components/FileUpload';
import { AudioRecorder } from './utils/audioRecorder';
import recognitionService from './services/recognitionService';
import spotifyService from './services/spotifyService';
import youtubeService from './services/youtubeService';

function App() {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [songData, setSongData] = useState(null);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  
  const audioRecorderRef = useRef(null);
  const recordingTimeoutRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    audioRecorderRef.current = new AudioRecorder();
    
    return () => {
      if (audioRecorderRef.current) {
        audioRecorderRef.current.cleanup();
      }
      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
      }
    };
  }, []);

  const startListening = async () => {
    try {
      setError(null);
      setSongData(null);

      if (!permissionGranted) {
        const success = await audioRecorderRef.current.initialize();
        if (!success) {
          setError('Microphone access denied. Please allow microphone access to use Opxm.');
          return;
        }
        setPermissionGranted(true);
      }

      audioRecorderRef.current.startRecording();
      setIsListening(true);

      recordingTimeoutRef.current = setTimeout(() => {
        stopListening();
      }, 10000);

    } catch (err) {
      setError('Failed to start recording: ' + err.message);
      setIsListening(false);
    }
  };

  const stopListening = async () => {
    try {
      setIsListening(false);
      setIsProcessing(true);
      
      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
      }

      const audioBlob = await audioRecorderRef.current.stopRecording();
      
      if (!audioBlob) {
        setError('No audio recorded');
        setIsProcessing(false);
        return;
      }

      const recognizedSong = await recognitionService.recognizeSong(audioBlob);
      
      if (!recognizedSong) {
        setError('No song found. Try playing the song louder.');
        setIsProcessing(false);
        return;
      }

      let spotifyData = null;
      if (recognizedSong.externalIds?.spotify) {
        spotifyData = await spotifyService.getTrackById(recognizedSong.externalIds.spotify);
      } else {
        spotifyData = await spotifyService.searchTrack(recognizedSong.title, recognizedSong.artist);
      }

      const youtubeData = await youtubeService.searchVideo(recognizedSong.title, recognizedSong.artist);
      console.log('YouTube data:', youtubeData);

      const completeSongData = {
        ...recognizedSong,
        albumArt: spotifyData?.albumArt || null,
        spotifyUrl: spotifyData?.spotifyUrl || null,
        youtubeUrl: youtubeData?.videoUrl || null,
      };
      console.log('Complete song data:', completeSongData);

      setSongData(completeSongData);
      setIsProcessing(false);

      // Ensure view resets to top after recognition
      if (pageRef.current) {
        pageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

    } catch (err) {
      setError('Recognition failed: ' + err.message);
      setIsProcessing(false);
    }
  };

  const handleFileUpload = async (file) => {
    try {
      setError(null);
      setSongData(null);
      setIsProcessing(true);

      const recognizedSong = await recognitionService.recognizeSong(file);
      
      if (!recognizedSong) {
        setError('No song found in the uploaded file.');
        setIsProcessing(false);
        return;
      }

      let spotifyData = null;
      if (recognizedSong.externalIds?.spotify) {
        spotifyData = await spotifyService.getTrackById(recognizedSong.externalIds.spotify);
      } else {
        spotifyData = await spotifyService.searchTrack(recognizedSong.title, recognizedSong.artist);
      }

      const youtubeData = await youtubeService.searchVideo(recognizedSong.title, recognizedSong.artist);
      console.log('YouTube data (file upload):', youtubeData);

      const completeSongData = {
        ...recognizedSong,
        albumArt: spotifyData?.albumArt || null,
        spotifyUrl: spotifyData?.spotifyUrl || null,
        youtubeUrl: youtubeData?.videoUrl || null,
      };
      console.log('Complete song data (file upload):', completeSongData);

      setSongData(completeSongData);
      setIsProcessing(false);

      // Ensure view resets to top after file processing
      if (pageRef.current) {
        pageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

    } catch (err) {
      setError('Failed to process file: ' + err.message);
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-black w-full">
      <OpiumBackground />
      <BackgroundBeamsWithCollision>
        <div ref={pageRef} className="relative z-50 flex flex-col items-center justify-center min-h-screen px-4 py-12 w-full">
          {/* Logo */}
          <Logo className="mb-3" />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 mb-6 text-center"
          >
            Discover any song in seconds ✨
          </motion.p>

          {/* Audio Visualizer */}
          <div className="w-full max-w-2xl mb-6">
            <AudioVisualizer 
              audioRecorder={audioRecorderRef.current} 
              isListening={isListening} 
            />
          </div>

          {/* Main Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <button
              onClick={isListening ? stopListening : startListening}
              disabled={isProcessing}
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 text-lg font-medium text-white bg-gradient-to-r from-red-600 to-red-800 rounded-lg hover:from-red-700 hover:to-red-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-900/50 hover:shadow-red-900/70 hover:scale-105"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : isListening ? (
                <>
                  <div className="w-3 h-3 bg-white rounded-sm animate-pulse" />
                  Stop Recording
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                  Start Listening
                </>
              )}
            </button>
          </motion.div>

          {/* OR Divider */}
          <div className="flex items-center gap-4 w-full max-w-2xl mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-800/30 to-transparent" />
            <span className="text-gray-500 text-sm font-medium">OR</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-800/30 to-transparent" />
          </div>

          {/* File Upload */}
          <div className="w-full max-w-2xl mb-6">
            <FileUpload onFileUpload={handleFileUpload} isProcessing={isProcessing} />
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 max-w-md"
            >
              <BackgroundGradient className="rounded-2xl p-6 bg-black">
                <p className="text-red-300 text-center">{error}</p>
              </BackgroundGradient>
            </motion.div>
          )}

          {/* Song Result Card */}
          <AnimatePresence>
            {songData && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className="max-w-2xl w-full"
              >
                <BackgroundGradient className="rounded-3xl p-1">
                  <Card className="p-8">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Album Art */}
                      {songData.albumArt && (
                        <img
                          src={songData.albumArt}
                          alt={songData.title}
                          className="w-full md:w-48 h-48 object-cover rounded-2xl"
                        />
                      )}
                      
                      {/* Song Info */}
                      <div className="flex-1">
                        <CardTitle className="text-3xl">{songData.title}</CardTitle>
                        <CardDescription className="mt-2 text-lg">
                          {songData.artist}
                        </CardDescription>
                        <p className="text-gray-500 mt-2">{songData.album}</p>
                        
                        {songData.score && (
                          <div className="mt-4 inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                            {Math.round(songData.score)}% Match
                          </div>
                        )}

                        {/* Links */}
                        <div className="flex flex-col gap-2 mt-6">
                          <div className="flex gap-3">
                            {songData.spotifyUrl && (
                              <a href={songData.spotifyUrl} target="_blank" rel="noopener noreferrer">
                                <HoverBorderGradient className="px-4 py-2 text-sm flex items-center gap-2">
                                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                                  </svg>
                                  Spotify
                                </HoverBorderGradient>
                              </a>
                            )}
                            {songData.youtubeUrl ? (
                              <a href={songData.youtubeUrl} target="_blank" rel="noopener noreferrer">
                                <HoverBorderGradient className="px-4 py-2 text-sm flex items-center gap-2">
                                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                  </svg>
                                  YouTube
                                </HoverBorderGradient>
                              </a>
                            ) : (
                              <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(songData.title + ' ' + songData.artist)}`} target="_blank" rel="noopener noreferrer">
                                <HoverBorderGradient className="px-4 py-2 text-sm flex items-center gap-2">
                                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                  </svg>
                                  YouTube
                                </HoverBorderGradient>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </BackgroundGradient>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 mb-8 text-center text-sm text-gray-600"
          >
            Made with ❤️ using ACRCloud, Spotify & YouTube APIs
          </motion.div>
        </div>
      </BackgroundBeamsWithCollision>
    </div>
  );
}

export default App;
