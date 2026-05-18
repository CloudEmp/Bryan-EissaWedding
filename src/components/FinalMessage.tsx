import { motion } from 'motion/react';
import Particles from './Particles';

export default function FinalMessage() {
  return (
    <section className="relative h-[100dvh] w-full flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/src/assets/images/wedding_gallery_3_1779013602498.png')] bg-cover bg-center opacity-20" />
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-[var(--color-base-bg)] to-transparent opacity-100" />
      </div>

      <Particles />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-200px" }}
        transition={{ duration: 2 }}
        className="relative z-10 px-6 max-w-3xl"
      >
        <p className="font-sans font-light uppercase tracking-widest text-[11px] opacity-60 mb-6">
          Thank you for being part of our journey
        </p>
        
        <h2 className="font-serif text-5xl md:text-7xl font-light mb-8 italic">
          Forever starts here
        </h2>
        
        <div className="mx-auto h-[1px] w-12 bg-black/30 mb-8" />
        
        <p className="font-serif text-2xl font-light tracking-wide">
          Bryan & Eissa
        </p>
      </motion.div>

      {/* CloudEmp Watermark */}
      <div className="absolute bottom-6 left-0 right-0 text-center z-10 flex justify-center">
        <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-black/30 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-sm border border-black/5 hover:text-black/50 transition-colors">
          Developed by CloudEmp ™
        </span>
      </div>
    </section>
  );
}
