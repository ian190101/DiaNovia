import { useState } from 'react';
import { motion } from 'motion/react';
import Swal from 'sweetalert2';
import { Heart } from 'lucide-react';
import CoupleSVG from './CoupleSVG';

interface LockScreenProps {
  onUnlock: () => void;
}

const CORRECT_PIN = '050825';

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [pin, setPin] = useState('');

  const handleKeyPress = (digit: string) => {
    if (pin.length < 6) {
      const newPin = pin + digit;
      setPin(newPin);
      if (newPin.length === 6) {
        checkPin(newPin);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const checkPin = (currentPin: string) => {
    if (currentPin === CORRECT_PIN) {
      Swal.fire({
        title: '¡Correcto!',
        text: 'Pasaste la primera prueba ❤️',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        background: '#0f172a',
        color: '#f8fafc',
        confirmButtonColor: '#ec4899',
        customClass: {
          title: 'title-font text-4xl text-pink-500',
          popup: 'border border-pink-500/20 backdrop-blur-xl bg-slate-900/90 rounded-3xl',
          confirmButton: 'rounded-full px-8 py-3 font-semibold text-lg hover:scale-105 transition-transform'
        }
      }).then(() => {
        onUnlock();
      });
    } else {
      Swal.fire({
        title: '¡Ups!',
        text: 'Esa no es la fecha correcta mi amor 🥺',
        icon: 'error',
        confirmButtonText: 'Intentar de nuevo',
        background: '#0f172a',
        color: '#f8fafc',
        confirmButtonColor: '#ec4899',
        customClass: {
          title: 'title-font text-4xl text-pink-500',
          popup: 'border border-pink-500/20 backdrop-blur-xl bg-slate-900/90 rounded-3xl',
          confirmButton: 'rounded-full px-8 py-3 font-semibold text-lg hover:scale-105 transition-transform'
        }
      }).then(() => {
        setPin('');
      });
    }
  };

  const keys = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    'Borrar', '0', ' '
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-8 max-w-md mx-auto"
    >
      <h1 className="title-font text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 text-center mb-6">
        ¡Feliz Día de la Novia, <br/> Mi Amor!
      </h1>

      <div className="glass-panel rounded-[2.5rem] p-5 sm:p-6 md:p-8 w-full max-w-sm flex flex-col items-center relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        
        <div className="w-40 h-40 sm:w-48 sm:h-48 mb-6 bg-slate-800/50 rounded-2xl border border-white/5 shadow-inner flex items-center justify-center">
          <CoupleSVG className="w-full h-full object-cover rounded-2xl opacity-90 drop-shadow-md" />
        </div>

        <h2 className="title-font text-2xl sm:text-3xl text-pink-300 mb-2">Ingresa la contraseña</h2>
        <p className="text-xs sm:text-sm text-slate-400 text-center mb-6">
          Pista: Un día muy especial para nosotros
        </p>

        {/* PIN Dots display */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 w-full border border-pink-500/30 rounded-full py-3 sm:py-4 bg-slate-900/50">
          {[...Array(6)].map((_, i) => (
            <motion.div 
              key={i}
              animate={i < pin.length ? { scale: [1, 1.2, 1] } : {}}
              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full flex items-center justify-center transition-colors duration-300 ${
                i < pin.length ? 'bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]' : 'bg-slate-700/50'
              }`}
            >
              {i < pin.length && <Heart className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white" fill="white" />}
            </motion.div>
          ))}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-3 sm:gap-y-4 w-full">
          {keys.map((key, i) => {
            if (key === ' ') return <div key={i} />;
            
            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => key === 'Borrar' ? handleDelete() : handleKeyPress(key)}
                className={`
                  flex items-center justify-center rounded-full
                  font-semibold text-xl sm:text-2xl transition-all duration-200
                  ${key === 'Borrar' 
                    ? 'text-xs sm:text-sm text-pink-400 font-medium' 
                    : 'w-14 h-14 sm:w-16 sm:h-16 bg-pink-500/10 text-pink-100 border border-pink-500/20 hover:bg-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.1)] hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]'}
                `}
                style={{
                  margin: '0 auto',
                  height: key === 'Borrar' ? '56px' : undefined
                }}
              >
                {key}
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.div>
  );
}
