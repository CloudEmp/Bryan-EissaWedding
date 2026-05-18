import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Particles from './Particles';

function ThreadAnimation() {
  return (
    <motion.div 
      className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.5, delay: 2.5, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 1000 200" className="w-full max-w-6xl h-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150 md:scale-100">
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0"/>
            <stop offset="20%" stopColor="#d4af37"/>
            <stop offset="50%" stopColor="#ffdf00"/>
            <stop offset="80%" stopColor="#d4af37"/>
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0"/>
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <motion.path
          d="M -100 150 Q 200 150, 400 120 T 500 100 C 550 80, 580 50, 620 50 C 660 50, 680 80, 680 100 C 680 120, 660 150, 620 150 C 580 150, 550 120, 500 100 C 450 80, 420 50, 380 50 C 340 50, 320 80, 320 100 C 320 120, 340 150, 380 150 C 420 150, 450 120, 500 100 Q 600 50, 1100 50"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="3"
          filter="url(#glow)"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{
            pathLength: { duration: 3.5, delay: 0.5, ease: [0.43, 0.13, 0.23, 0.96] },
            opacity: { duration: 1, delay: 0.5 }
          }}
        />
        <motion.path
          d="M -100 150 Q 200 150, 400 120 T 500 100 C 550 80, 580 50, 620 50 C 660 50, 680 80, 680 100 C 680 120, 660 150, 620 150 C 580 150, 550 120, 500 100 C 450 80, 420 50, 380 50 C 340 50, 320 80, 320 100 C 320 120, 340 150, 380 150 C 420 150, 450 120, 500 100 Q 600 50, 1100 50"
          fill="none"
          stroke="#fff"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 3.5, delay: 0.5, ease: [0.43, 0.13, 0.23, 0.96] },
            opacity: { duration: 1, delay: 0.5 }
          }}
        />
      </svg>
    </motion.div>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Background with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 h-[120%] w-full"
        style={{ y, scale }}
      >
        <div className="absolute inset-0 bg-[url('/src/assets/images/heropage.png')] bg-cover bg-center" />
        {/* Gradients to blend with background color and ensure high contrast for text */}
        <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/30 to-[var(--color-base-bg)] opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--color-base-bg)] to-transparent" />
      </motion.div>

      <Particles />

      <ThreadAnimation />

      {/* Content */}
      <motion.div 
        className="relative z-10 px-6 py-12 flex flex-col items-center text-center w-full mt-12"
        style={{ opacity }}
      >
        <motion.span 
          initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
          className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] mb-6 block gold-text font-bold drop-shadow-md"
        >
          You are joyfully invited to the wedding celebration of
        </motion.span>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2.5, delay: 2.2, ease: "easeOut" }}
          className="flex items-center justify-center w-full font-serif text-6xl md:text-8xl font-medium tracking-tighter mb-6 leading-none text-gray-900 drop-shadow-xl"
        >
          <span className="flex-1 text-right pr-3 md:pr-6">Bry</span>
          <span className="text-4xl md:text-6xl opacity-60 flex-none">&</span>
          <span className="flex-1 text-left pl-3 md:pl-6">Eissa</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, filter: 'blur(5px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 3.0 }}
          className="flex flex-col items-center mb-12 drop-shadow-md text-gray-900"
        >
          <div className="h-[2px] w-16 bg-gray-900/60 mb-6 drop-shadow-lg" />
          <p className="font-sans text-[12px] md:text-[13px] tracking-[0.4em] uppercase font-bold">
            October 17, 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 3.8 }}
          className="max-w-md mx-auto mt-4 drop-shadow-md text-gray-900"
        >
          <p className="font-serif text-xl md:text-2xl font-medium italic opacity-90 leading-relaxed mb-4">
            "I have found the one whom my soul loves."
          </p>
          <p className="font-sans text-[9px] uppercase tracking-[0.3em] opacity-50">
            Song of Solomon 3:4
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
