import { motion } from 'motion/react';
import { Volume2 } from 'lucide-react';

interface IntroScreenProps {
  onEnter: () => void;
}

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-[var(--color-base-bg)]"
      onClick={onEnter}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 4, ease: "easeInOut" }}
    >
      {/* Background with slow scale and soft blur */}
      <motion.div
        className="absolute inset-0 z-0 bg-[url('/src/assets/images/wedding_gallery_1_1779013573656.png')] bg-cover bg-center"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        style={{ filter: 'blur(8px)' }}
      />
      
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-base-bg)] via-[var(--color-base-bg)]/60 to-transparent z-10"></div>

      <div className="relative z-20 flex flex-col items-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-[10px] uppercase tracking-[0.3em] mb-4 font-sans gold-text"
        >
          A love story worth celebrating
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 1 }}
          className="flex items-center justify-center w-full font-serif text-6xl md:text-8xl font-light tracking-tighter mb-16 leading-none"
        >
          <span className="flex-1 text-right pr-4">Bry</span>
          <span className="text-4xl opacity-40 flex-none">&</span>
          <span className="flex-1 text-left pl-4">Eissa</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.5, delay: 3 }}
          className="mt-8 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-2 text-[8px] md:text-[9px] uppercase tracking-[0.3em] font-sans opacity-80 gold-text">
            <Volume2 size={12} />
            <span>Sound on for full experience</span>
          </div>
          
          <div className="text-[9px] uppercase tracking-[0.4em] font-sans animate-pulse border-b border-black/20 pb-1 mt-4">
            Tap anywhere to enter
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
