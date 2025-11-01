import { motion } from 'framer-motion';

/**
 * Logo Component - Opium/Playboi Carti Style
 * 
 * Dark, edgy aesthetic with:
 * - Gothic font style
 * - Dark red gradient
 * - Subtle glitch effect
 */

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Sound wave icon - dark red theme */}
      <motion.div
        className="flex items-end gap-1 h-10"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            animate={{
              scaleY: [0.4, 1, 0.6, 1, 0.4],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
            className="w-1.5 bg-gradient-to-t from-red-900 via-red-600 to-red-400 rounded-sm"
            style={{
              height: [18, 36, 42, 32, 22][i],
              originY: 1,
            }}
          />
        ))}
      </motion.div>

      {/* Logo text - gothic style */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative"
      >
        <h1 className="text-6xl md:text-7xl font-black tracking-tighter">
          <span className="bg-gradient-to-b from-red-400 via-red-500 to-red-900 bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">
            Opxm
          </span>
        </h1>
        
        {/* Subtle glitch effect overlay */}
        <motion.div
          className="absolute inset-0 text-6xl md:text-7xl font-black tracking-tighter text-red-600 opacity-30 mix-blend-screen"
          animate={{
            x: [0, -2, 2, 0],
            opacity: [0.3, 0.2, 0.3],
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        >
          Opxm
        </motion.div>
      </motion.div>
    </div>
  );
}
