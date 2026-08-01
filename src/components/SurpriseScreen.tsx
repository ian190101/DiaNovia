import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Heart, Sparkles } from 'lucide-react';
import Carousel from './Carousel';

export default function SurpriseScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Attempt auto-play, some browsers might block it.
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay was prevented. User needs to interact.
        setIsPlaying(false);
      });
    }
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen py-12 px-4 md:px-8 max-w-2xl mx-auto flex flex-col items-center justify-start overflow-y-auto overflow-x-hidden pb-32"
    >
      <audio 
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/10/25/audio_27ed2e2553.mp3" 
        loop
      />

      {/* Floating Audio Player Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        onClick={toggleAudio}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 w-14 h-14 rounded-full bg-pink-600/80 backdrop-blur-md shadow-[0_0_20px_rgba(236,72,153,0.5)] flex items-center justify-center text-white hover:bg-pink-500 transition-colors"
      >
        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
      </motion.button>

      {/* Header section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mb-10 w-full"
      >
        <div className="flex justify-center items-center gap-2 sm:gap-3 mb-2">
          <Sparkles className="text-pink-400 w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
          <h1 className="title-font text-6xl sm:text-7xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-br from-pink-400 to-red-500">
            Te amo
          </h1>
          <Sparkles className="text-pink-400 w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="glass-panel rounded-3xl p-5 sm:p-6 md:p-8 mt-6 sm:mt-8 relative"
        >
          <Heart className="absolute -top-4 -right-4 w-8 h-8 sm:w-10 sm:h-10 text-pink-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)] -rotate-12" fill="currentColor" />
          <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-medium">
            Quiero que seas tú y siempre tú, y estoy comprometido a enamorarte cada día, a hacerte feliz cada día y lo siento si no soy perfecto, pero contigo trato de sacar una mejor versión quiero que tengas este pequeño detalle que sé que no es gran cosa pero la intención es lo que cuenta.
          </p>
        </motion.div>
      </motion.div>

      {/* Divider */}
      <motion.div 
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="w-full h-px bg-gradient-to-r from-transparent via-pink-500/50 to-transparent my-8 sm:my-10"
      />

      {/* Carousel Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="w-full text-center flex flex-col items-center"
      >
        <h2 className="title-font text-4xl sm:text-5xl md:text-6xl text-pink-400 mb-2">¡Feliz día de la novia!!!</h2>
        <p className="text-slate-300 text-base sm:text-lg mb-6 sm:mb-8">Algunos de nuestros momentos.</p>
        
        <Carousel />
      </motion.div>
      
    </motion.div>
  );
}
