import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';


const IMAGES = [  
  "https://i.ibb.co/FpdnMDd/Whats-App-Image-2026-08-01-at-12-14-16-PM-4.jpg",
  "https://i.ibb.co/jvFBhyRw/Whats-App-Image-2026-08-01-at-12-14-16-PM-3.jpg",
  "https://i.ibb.co/1twkgG19/Whats-App-Image-2026-08-01-at-12-14-16-PM-2.jpg",
  "https://i.ibb.co/pkmCrpy/Whats-App-Image-2026-08-01-at-12-14-16-PM-1.jpg",
  "https://i.ibb.co/v43QXRC4/Whats-App-Image-2026-08-01-at-12-14-16-PM.jpg",
  "https://i.ibb.co/4ZqqWC4T/Whats-App-Image-2026-08-01-at-12-14-15-PM-6.jpg",
  "https://i.ibb.co/yncH1dcP/Whats-App-Image-2026-08-01-at-12-14-15-PM-5.jpg",
  "https://i.ibb.co/S8YC506/Whats-App-Image-2026-08-01-at-12-14-15-PM-4.jpg",
  "https://i.ibb.co/b5pZSqHs/Whats-App-Image-2026-08-01-at-12-14-15-PM-3.jpg",
  "https://i.ibb.co/k6W0XMYw/Whats-App-Image-2026-08-01-at-12-14-15-PM-2.jpg",
  "https://i.ibb.co/KxkmhXPy/Whats-App-Image-2026-08-01-at-12-14-15-PM-1.jpg",
  "https://i.ibb.co/Cs0jwnKJ/Whats-App-Image-2026-08-01-at-12-14-15-PM.jpg",
  "https://i.ibb.co/Mx54rC5P/Whats-App-Image-2026-08-01-at-12-14-14-PM-7.jpg",
  "https://i.ibb.co/rfM72QDm/Whats-App-Image-2026-08-01-at-12-14-14-PM-6.jpg",
  "https://i.ibb.co/SXBf5hqR/Whats-App-Image-2026-08-01-at-12-14-14-PM-5.jpg",
  "https://i.ibb.co/5xrnVvk1/Whats-App-Image-2026-08-01-at-12-14-14-PM-4.jpg",
  "https://i.ibb.co/GQ4kr20t/Whats-App-Image-2026-08-01-at-12-14-14-PM-3.jpg",
  "https://i.ibb.co/VWzRggnn/Whats-App-Image-2026-08-01-at-12-14-14-PM-2.jpg",
  "https://i.ibb.co/Kzqw9y29/Whats-App-Image-2026-08-01-at-12-14-14-PM-1.jpg",
  "https://i.ibb.co/pjQp7mtB/Whats-App-Image-2026-08-01-at-12-14-14-PM.jpg",
  "https://i.ibb.co/Z6Y7cs0G/Whats-App-Image-2026-08-01-at-12-14-13-PM-6.jpg",
  "https://i.ibb.co/mVc4cgfN/Whats-App-Image-2026-08-01-at-12-14-13-PM-5.jpg",
  "https://i.ibb.co/67sMLCx5/Whats-App-Image-2026-08-01-at-12-14-13-PM-4.jpg",
  "https://i.ibb.co/cch2vvNP/Whats-App-Image-2026-08-01-at-12-14-13-PM-3.jpg",
  "https://i.ibb.co/PGTxQGKP/Whats-App-Image-2026-08-01-at-12-14-13-PM-2.jpg",
  "https://i.ibb.co/T6gjsLN/Whats-App-Image-2026-08-01-at-12-14-13-PM-1.jpg",
  "https://i.ibb.co/VY9KpQB2/Whats-App-Image-2026-08-01-at-12-14-13-PM.jpg",
  "https://i.ibb.co/gL9vKCWp/Whats-App-Image-2026-08-01-at-12-14-12-PM-6.jpg",
  "https://i.ibb.co/RTQjpr1D/Whats-App-Image-2026-08-01-at-12-14-12-PM-5.jpg",
  "https://i.ibb.co/cSd80PBK/Whats-App-Image-2026-08-01-at-12-14-12-PM-4.jpg",
  "https://i.ibb.co/1t4jGpW3/Whats-App-Image-2026-08-01-at-12-14-12-PM-3.jpg",
  "https://i.ibb.co/LdgwcrkB/Whats-App-Image-2026-08-01-at-12-14-12-PM-2.jpg",
  "https://i.ibb.co/ccgrWBCR/Whats-App-Image-2026-08-01-at-12-14-12-PM-1.jpg",
  "https://i.ibb.co/fYXFtN6M/Whats-App-Image-2026-08-01-at-12-14-12-PM.jpg",
  "https://i.ibb.co/kspY6hDV/Whats-App-Image-2026-08-01-at-12-14-10-PM-4.jpg",
  "https://i.ibb.co/Y70NfCbf/Whats-App-Image-2026-08-01-at-12-14-10-PM-3.jpg",
  "https://i.ibb.co/kVBdqNpQ/Whats-App-Image-2026-08-01-at-12-14-10-PM-2.jpg",
  "https://i.ibb.co/tMcz0P7G/Whats-App-Image-2026-08-01-at-12-14-10-PM-1.jpg",
  "https://i.ibb.co/fzJpwb4p/Whats-App-Image-2026-08-01-at-12-14-10-PM.jpg"
];



const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    hiddenRight: {
      x: "100%",
      opacity: 0,
    },
    hiddenLeft: {
      x: "-100%",
      opacity: 0,
    },
    visible: {
      x: "0",
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2,
      },
    },
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) =>
      prevIndex + 1 === IMAGES.length ? 0 : prevIndex + 1
    );
  };

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex - 1 < 0 ? IMAGES.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden glass shadow-2xl border-pink-500/20 group">
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.img
          key={currentIndex}
          src={IMAGES[currentIndex]}
          custom={direction}
          variants={slideVariants}
          initial={direction > 0 ? "hiddenRight" : "hiddenLeft"}
          animate="visible"
          exit="exit"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);

            if (swipe < -swipeConfidenceThreshold) {
              handleNext();
            } else if (swipe > swipeConfidenceThreshold) {
              handlePrevious();
            }
          }}
          className="absolute inset-0 w-full h-full object-cover rounded-3xl cursor-grab active:cursor-grabbing"
          alt="Momento especial"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />

      {/* Navigation Controls */}
      <button
        onClick={handlePrevious}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/40 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-pink-500/50 transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/40 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-pink-500/50 transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {IMAGES.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-pink-500 w-4' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
