import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out flex justify-center ${
        scrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className={`px-6 py-3 rounded-full flex gap-4 md:gap-8 items-center text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-sans font-medium transition-all duration-500 ${
        scrolled ? 'glass-panel shadow-2xl shadow-black/5 border-black/10' : ''
      }`}>
        <button onClick={() => scrollTo('story')} className="hover:text-[var(--color-gold)] transition-colors opacity-80 hover:opacity-100">Story</button>
        <button onClick={() => scrollTo('gallery')} className="hover:text-[var(--color-gold)] transition-colors opacity-80 hover:opacity-100">Gallery</button>
        <button onClick={() => scrollTo('entourage')} className="hover:text-[var(--color-gold)] transition-colors opacity-80 hover:opacity-100">Entourage</button>
        <button onClick={() => scrollTo('details')} className="hover:text-[var(--color-gold)] transition-colors opacity-80 hover:opacity-100">Details</button>
        <button onClick={() => scrollTo('rsvp')} className="hover:text-[var(--color-base-bg)] hover:bg-[var(--color-base-text)] border border-black/20 rounded-full px-4 py-1.5 transition-colors opacity-90 hover:opacity-100">RSVP</button>
      </div>
    </motion.nav>
  );
}
