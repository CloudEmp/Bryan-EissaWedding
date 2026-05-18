import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import newVid from '../assets/newvid.mp4';

export default function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="pt-12 pb-24 md:pt-16 md:pb-32 relative overflow-hidden bg-[var(--color-base-bg)]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -8 }}
          className="w-full max-w-5xl mx-auto bg-[#FAF9F6] p-10 md:p-14 shadow-xl hover:shadow-2xl transition-shadow duration-700 border border-black/5 rounded-sm relative group"
        >
          {/* Decorative frame overlay matching Event Details */}
          <div className="absolute top-2 left-2 right-2 bottom-2 border-[1px] border-yellow-700/20 pointer-events-none rounded-sm transition-all duration-700 group-hover:border-yellow-700/40 group-hover:inset-3.5" />
          
          <div className="relative aspect-video md:aspect-[21/9] rounded-sm overflow-hidden border border-black/5">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              src={newVid}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="font-serif italic text-2xl md:text-3xl font-light opacity-90 text-[var(--color-base-text)]">
            "You are my today and all of my tomorrows."
          </p>
          <div className="h-[1px] w-12 bg-black/20 mx-auto mt-8" />
        </motion.div>
      </div>
    </section>
  );
}
