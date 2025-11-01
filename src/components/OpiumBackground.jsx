import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';

/**
 * OpiumBackground Component
 * 
 * Dark, gothic Playboi Carti / Opium aesthetic with:
 * - Mesh gradient with dark red tones
 * - Gothic cross patterns
 * - Mouse-tracking distortion effect
 * - Grain texture overlay
 * - Blood-red accents
 */

export default function OpiumBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const rotateX = useTransform(mouseY, [0, window.innerHeight], [5, -5]);
  const rotateY = useTransform(mouseX, [0, window.innerWidth], [-5, 5]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Mesh gradient base - Opium red/black theme */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(at 0% 0%, #4d0000 0%, transparent 50%),
            radial-gradient(at 100% 0%, #660000 0%, transparent 50%),
            radial-gradient(at 100% 100%, #4d0000 0%, transparent 50%),
            radial-gradient(at 0% 100%, #7f1d1d 0%, transparent 50%),
            #000000
          `,
        }}
      />

      {/* Mouse-reactive gradient layer */}
      <motion.div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          background: `radial-gradient(500px circle at ${mouseX.get()}px ${mouseY.get()}px, rgba(220, 38, 38, 0.25), transparent 70%)`,
        }}
      />

      {/* Gothic cross pattern overlay */}
      <motion.div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          rotateX,
          rotateY,
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 80px, #dc2626 80px, #dc2626 81px),
            repeating-linear-gradient(90deg, transparent, transparent 80px, #dc2626 80px, #dc2626 81px)
          `,
        }}
      />

      {/* Animated blood drip effect */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[1px] bg-gradient-to-b from-red-800/50 to-transparent"
          style={{
            left: `${(i + 1) * 9}%`,
            height: '100%',
          }}
          animate={{
            opacity: [0, 0.5, 0],
            scaleY: [0, 1, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: i * 1.2,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Floating gothic symbols */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`symbol-${i}`}
          className="absolute text-red-900/30 font-bold text-5xl select-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.15, 0.4, 0.15],
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          ✝
        </motion.div>
      ))}

      {/* Red particles with mouse interaction */}
      {[...Array(30)].map((_, i) => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        return (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1.5 h-1.5 bg-red-600/50 rounded-full shadow-[0_0_8px_rgba(220,38,38,0.5)]"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 4 + 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}

      {/* Vignette overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.9) 100%)',
        }}
      />

      {/* Film grain texture */}
      <div
        className="absolute inset-0 opacity-[0.25] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Scanline effect */}
      <motion.div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139, 0, 0, 0.3) 2px, rgba(139, 0, 0, 0.3) 4px)',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '0px 4px'],
        }}
        transition={{
          duration: 0.1,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}
