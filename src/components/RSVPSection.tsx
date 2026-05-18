import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

function Countdown() {
  const targetDate = new Date('2026-10-17T00:00:00').getTime();
  
  const calculateTimeLeft = () => {
    const distance = targetDate - new Date().getTime();
    if (distance < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) {
    return null; 
  }

  return (
    <div className="flex gap-4 justify-center mb-10 w-full max-w-sm mx-auto opacity-80">
      <div className="border border-black/20 w-16 h-16 md:w-20 md:h-20 flex flex-col items-center justify-center rounded-sm bg-black/5 hover:bg-black/10 transition-colors">
        <span className="font-serif text-2xl md:text-3xl font-light">{timeLeft.days}</span>
        <span className="font-sans text-[8px] tracking-[0.2em] uppercase mt-1">Days</span>
      </div>
      <div className="border border-black/20 w-16 h-16 md:w-20 md:h-20 flex flex-col items-center justify-center rounded-sm bg-black/5 hover:bg-black/10 transition-colors">
        <span className="font-serif text-2xl md:text-3xl font-light">{timeLeft.hours}</span>
        <span className="font-sans text-[8px] tracking-[0.2em] uppercase mt-1">Hours</span>
      </div>
      <div className="border border-black/20 w-16 h-16 md:w-20 md:h-20 flex flex-col items-center justify-center rounded-sm bg-black/5 hover:bg-black/10 transition-colors">
        <span className="font-serif text-2xl md:text-3xl font-light">{timeLeft.minutes}</span>
        <span className="font-sans text-[8px] tracking-[0.2em] uppercase mt-1">Mins</span>
      </div>
      <div className="border border-black/20 w-16 h-16 md:w-20 md:h-20 flex flex-col items-center justify-center rounded-sm bg-black/5 hover:bg-black/10 transition-colors">
        <span className="font-serif text-2xl md:text-3xl font-light">{timeLeft.seconds}</span>
        <span className="font-sans text-[8px] tracking-[0.2em] uppercase mt-1">Secs</span>
      </div>
    </div>
  );
}

export default function RSVPSection() {
  return (
    <section id="rsvp" className="py-32 px-6 border-t border-black/5 relative bg-white">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] mb-6 block gold-text">06. RSVP</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">Will You Join Us?</h2>
          <p className="font-sans font-light opacity-80 mb-12 text-balance leading-relaxed">
            We would love to celebrate our special day with you. Please confirm your attendance by September 17, 2026.
          </p>

          <Countdown />

          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLScRcXp_CtwZidq7vc7AKtOIch6Q4-D3blvuQc-ynjZZ-IGdQA/viewform?usp=publish-editor" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-5 border border-black/30 rounded-full font-sans uppercase tracking-[0.2em] text-xs hover:bg-[var(--color-base-text)] hover:text-[var(--color-base-bg)] transition-colors duration-500"
          >
            RSVP Here
          </a>
        </motion.div>
      </div>
    </section>
  );
}
