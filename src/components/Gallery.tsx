import { motion } from 'motion/react';

import firstMeet from '../assets/images/firstmeeet.jpg';
import becomeCouple from '../assets/images/becomeacouple.jpg';
import proposal from '../assets/images/proposal.jpg';
import weddingNow from '../assets/images/weddingnow.jpg';
import img1 from '../assets/images/1.jpg';
import img2 from '../assets/images/2.jpg';
import img3 from '../assets/images/3.jpg';
import img4 from '../assets/images/4.jpg';
import img5 from '../assets/images/5.jpg';

const imagesRow1 = [
  { src: img1, alt: "Gallery Image 1" },
  { src: img2, alt: "Gallery Image 2" },
  { src: img3, alt: "Gallery Image 3" },
  { src: img4, alt: "Gallery Image 4" },
  { src: img5, alt: "Gallery Image 5" },
];

const imagesRow2 = [
  { src: firstMeet, alt: "First Meeting" },
  { src: img1, alt: "Memories" },
  { src: becomeCouple, alt: "Become a Couple" },
  { src: img2, alt: "Together" },
  { src: proposal, alt: "Proposal" },
  { src: img3, alt: "Smiles" },
  { src: weddingNow, alt: "Wedding" },
  { src: img4, alt: "Joy" },
  { src: img5, alt: "Love" },
];

function StaticGalleryImage({ img, index }: { img: any, index: number }) {
  const aspects = ['aspect-[3/4]', 'aspect-[4/3]', 'aspect-[1/1]', 'aspect-[4/5]', 'aspect-[16/9]', 'aspect-[3/5]'];
  const aspect = aspects[index % aspects.length];

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className={`relative w-full ${aspect} bg-black/5 rounded-sm overflow-hidden group cursor-pointer break-inside-avoid`}
    >
      <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
      <img 
        src={img.src} 
        alt={img.alt}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 hover:opacity-100"
      />
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 overflow-hidden bg-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full"
      >
        <div className="text-center mb-16 px-4">
          <span className="text-[10px] uppercase tracking-[0.2em] gold-text mb-4 block">03. Gallery</span>
          <h2 className="font-serif text-3xl font-light">Captured Memories</h2>
        </div>

        <div className="relative w-full overflow-hidden pause-marquee">
          {/* Fading edges for smooth entry/exit */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-48 bg-gradient-to-r from-[var(--color-base-bg)] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-48 bg-gradient-to-l from-[var(--color-base-bg)] to-transparent z-20 pointer-events-none" />
          
          <div className="flex w-max animate-marquee gap-4 md:gap-8 pr-4 md:pr-8">
            {[...imagesRow1, ...imagesRow1].map((img, i) => (
              <div
                key={`row1-${i}`}
                className="relative flex-none w-[65vw] sm:w-[45vw] md:w-[35vw] lg:w-[25vw] xl:w-[20vw] aspect-[3/4] bg-black/5 rounded-sm overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img 
                  src={img.src} 
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-24">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 md:gap-8 space-y-3 md:space-y-8">
            {imagesRow2.map((img, i) => (
              <StaticGalleryImage key={`row2-${i}`} img={img} index={i} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
