import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

import firstMeetImg from '../assets/images/firstmeeet.jpg';
import becameCoupleImg from '../assets/images/becomeacouple.jpg';
import proposalImg from '../assets/images/proposal.jpg';
import weddingNowImg from '../assets/images/weddingnow.jpg';

function TypewriterText({ text, className = "" }: { text: string; className?: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayedText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [isInView, text]);

  return (
    <p ref={ref} className={className}>
      {displayedText}
      {isInView && displayedText.length < text.length && (
        <span className="animate-pulse opacity-50 relative inline-block -translate-y-0.5">|</span>
      )}
    </p>
  );
}

const timelineEvents = [
  {
    year: "2019",
    title: "First Meeting",
    description: "What started as a simple hello over coffee turned into hours of endless conversation. We didn't know it then, but our lives had just changed forever.",
    image: firstMeetImg
  },
  {
    year: "2021",
    title: "Became a Couple",
    description: "Through late-night drives and shared dreams, we found home in each other. It was always meant to be.",
    image: becameCoupleImg
  },
  {
    year: "2024",
    title: "The Proposal",
    description: "Under a sky full of stars, a question was asked and a tearful 'Yes' echoed in the cool night air.",
    image: proposalImg
  },
  {
    year: "2026",
    title: "The Wedding Day",
    description: "The day we finally say 'I do' and begin our greatest adventure surrounded by the people we love.",
    image: weddingNowImg
  }
];

function TimelineItem({ event, index }: { event: typeof timelineEvents[0], index: number }) {
  const isEven = index % 2 === 0;
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"]
  });

  // Dramatic fade/blur reveal
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], ["blur(12px) brightness(0.5)", "blur(0px) brightness(1)", "blur(0px) brightness(1)", "blur(12px) brightness(0.5)"]);
  
  // Parallax movement for depth
  const yText = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const yImage = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const yBg = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  
  const rotateImage = useTransform(scrollYProgress, [0, 1], [isEven ? 8 : -8, isEven ? -8 : 8]);
  const scaleImage = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  // Pulse effect when exactly centered
  const glowOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const pulseScale = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [1, 1.5, 1]);

  return (
    <div ref={ref} className={`flex flex-col md:flex-row relative items-center justify-center gap-8 md:gap-0 min-h-[60vh] ${isEven ? 'md:flex-row-reverse' : ''}`}>
      {/* Dynamic Glowing Dot on the Timeline Thread */}
      <motion.div 
        style={{ opacity: glowOpacity, scale: pulseScale }}
        className="hidden md:block absolute left-1/2 w-4 h-4 bg-yellow-400 rounded-full md:-translate-x-1/2 z-20 shadow-[0_0_20px_rgba(251,191,36,1)]" 
      />
      
      {/* Background purely for parallax depth */}
      <motion.div 
        style={{ y: yBg, opacity }}
        className="absolute inset-0 max-w-lg mx-auto bg-gradient-to-tr from-black/5 to-transparent rounded-full blur-3xl -z-10"
      />
      
      {/* Content Box */}
      <motion.div 
        style={{ opacity, filter: blur, y: yText }}
        className={`w-full md:w-1/2 text-center flex flex-col justify-center px-4 ${isEven ? 'md:pl-16 md:text-left md:items-start' : 'md:pr-16 md:text-right md:items-end'} order-2 md:order-none z-10`}
      >
        <motion.div style={{ opacity: glowOpacity }} className="text-[11px] font-bold text-yellow-600 block mb-2 font-mono uppercase tracking-[0.3em]">{event.year}</motion.div>
        <div className="font-serif tracking-wide text-[var(--color-base-text)] text-3xl md:text-4xl mb-6 font-bold drop-shadow-md">{event.title}</div>
        <TypewriterText 
          text={event.description}
          className="font-sans text-base md:text-[15px] opacity-80 leading-relaxed max-w-[320px] mx-auto md:mx-0 min-h-[100px] text-gray-800"
        />
      </motion.div>

      {/* Image Box */}
      <div className={`w-full md:w-1/2 flex justify-center ${isEven ? 'md:pr-16 md:justify-end' : 'md:pl-16 md:justify-start'} order-1 md:order-none perspective-1000`}>
        <motion.div 
          style={{ opacity, filter: blur, y: yImage, rotateZ: rotateImage, scale: scaleImage }}
          className="relative w-[90%] max-w-[500px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl cursor-pointer transition-transform duration-700 ease-out hover:scale-110 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:z-30 group ring-1 ring-black/10"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover opacity-90 transition-all duration-1000 ease-out group-hover:scale-110 group-hover:opacity-100"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function OurStory() {
const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="story" className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24 md:mb-32"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] gold-text mb-4 block font-bold">02. Our Story</span>
          <h2 className="font-serif text-4xl md:text-5xl font-medium drop-shadow-sm">The Journey</h2>
        </motion.div>

        <div className="relative" ref={timelineRef}>
          {/* Vertical Line - The Living Thread */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 -translate-x-1/2 overflow-hidden rounded-full">
            <motion.div 
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-600 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]"
            />
          </div>

          <div className="space-y-32 md:space-y-48">
            {timelineEvents.map((event, index) => (
              <TimelineItem key={event.year} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
