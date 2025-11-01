import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * AudioVisualizer Component
 * 
 * Creates those cool animated bars that react to audio frequency.
 * Uses Canvas API for smooth, performant rendering.
 * 
 * How it works:
 * 1. Gets frequency data from AudioRecorder (0-255 for each frequency band)
 * 2. Draws bars on canvas, height based on frequency value
 * 3. Updates 60 times per second using requestAnimationFrame
 */

export default function AudioVisualizer({ audioRecorder, isListening }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!isListening || !audioRecorder) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const draw = () => {
      const frequencyData = audioRecorder.getFrequencyData();
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      // Draw settings
      const barWidth = 3;
      const barGap = 2;
      const numBars = Math.floor(canvas.offsetWidth / (barWidth + barGap));
      const step = Math.floor(frequencyData.length / numBars);

      // Draw each bar
      for (let i = 0; i < numBars; i++) {
        const value = frequencyData[i * step] || 0;
        const barHeight = (value / 255) * canvas.offsetHeight;
        
        // Create gradient for each bar - dark red theme
        const gradient = ctx.createLinearGradient(0, canvas.offsetHeight, 0, canvas.offsetHeight - barHeight);
        gradient.addColorStop(0, '#7f1d1d'); // dark red
        gradient.addColorStop(0.5, '#dc2626'); // red
        gradient.addColorStop(1, '#ef4444'); // bright red
        
        ctx.fillStyle = gradient;
        ctx.fillRect(
          i * (barWidth + barGap),
          canvas.offsetHeight - barHeight,
          barWidth,
          barHeight
        );
      }

      // Continue animation loop
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isListening, audioRecorder]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full h-32 glass-enhanced rounded-2xl p-4 border-2 border-red-900/20 bg-black/40 backdrop-blur-sm"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full rounded-lg"
        style={{ display: isListening ? 'block' : 'none' }}
      />
      {!isListening && (
        <div className="flex items-center justify-center h-full text-gray-500">
          Press the button to start listening
        </div>
      )}
    </motion.div>
  );
}
