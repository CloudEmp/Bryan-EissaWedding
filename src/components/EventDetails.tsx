import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin } from 'lucide-react';
import { useRef } from 'react';
import churchImg from '../assets/images/church.png';
import receptionImg from '../assets/images/reception.jpg';
import attireImg from '../assets/images/attirefil.png';

const timelineEvents = [
  { time: "2:00 PM", title: "Wedding Ceremony", location: "San Agustin Church" },
  { time: "5:00 PM", title: "Cocktail Hour", location: "The Manila Hotel Foyer" },
  { time: "6:30 PM", title: "Dinner Reception", location: "Grand Ballroom" },
  { time: "8:00 PM", title: "Celebration & Dancing", location: "Until Midnight" }
];

export default function EventDetails() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="details" className="pt-32 pb-24 md:pb-32 px-4 md:px-6 relative overflow-hidden bg-[var(--color-base-bg)]">
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16 md:mb-24 relative z-50"
        >
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] mb-4 block gold-text font-bold">05. Event Details</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900 drop-shadow-sm">The Invitations</h2>
        </motion.div>

        <div className="flex flex-col items-center w-full gap-16 md:gap-24 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            {/* Ceremony Card - Envelope Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full bg-[#FAF9F6] p-8 md:p-14 shadow-lg border border-black/5 rounded-sm relative group overflow-hidden"
            >
              {/* Animated Inner Border */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
                className="absolute top-3 left-3 right-3 bottom-3 border-[1px] border-yellow-700/20 pointer-events-none rounded-sm"
              ></motion.div>
              
              <div className="mb-8 relative rounded-sm overflow-hidden border border-black/5 h-64">
                <img src={churchImg} alt="San Agustin Church" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
              <h3 className="font-serif italic text-3xl mb-8 text-center text-gray-900 border-b border-black/10 pb-6 relative">Ceremony</h3>
              <div className="space-y-6 font-sans font-light text-center text-gray-800 relative">
                <div>
                  <strong className="block font-medium uppercase text-[10px] tracking-[0.2em] mb-2 text-yellow-700">Date & Time</strong>
                  <span className="text-lg">October 17, 2026</span><br />
                  <span className="text-sm opacity-80">Two o'clock in the afternoon</span>
                </div>
                <div>
                  <strong className="block font-medium uppercase text-[10px] tracking-[0.2em] mb-2 text-yellow-700 mt-6">Venue</strong>
                  <span className="text-lg">San Agustin Church</span><br />
                  <span className="text-sm opacity-80">General Luna St, Manila</span>
                </div>
              </div>
              <div className="flex justify-center mt-10 relative">
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] border border-black/20 px-6 py-3 hover:bg-yellow-700 hover:text-white hover:border-yellow-700 transition-colors duration-500 rounded-sm"
                >
                  <MapPin size={14} /> View Location
                </a>
              </div>
            </motion.div>

            {/* Reception Card - Envelope Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="w-full bg-[#FAF9F6] p-8 md:p-14 shadow-lg border border-black/5 rounded-sm relative group overflow-hidden"
            >
              {/* Animated Inner Border */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                className="absolute top-3 left-3 right-3 bottom-3 border-[1px] border-yellow-700/20 pointer-events-none rounded-sm"
              ></motion.div>

              <div className="mb-8 relative rounded-sm overflow-hidden border border-black/5 h-64">
                <img src={receptionImg} alt="The Manila Hotel" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
              <h3 className="font-serif italic text-3xl mb-8 text-center text-gray-900 border-b border-black/10 pb-6 relative">Reception</h3>
              <div className="space-y-6 font-sans font-light text-center text-gray-800 relative">
                <div>
                  <strong className="block font-medium uppercase text-[10px] tracking-[0.2em] mb-2 text-yellow-700">Time</strong>
                  <span className="text-sm opacity-80">Cocktails start at</span> 
                  <span className="block text-lg">Five o'clock in the evening</span>
                </div>
                <div>
                  <strong className="block font-medium uppercase text-[10px] tracking-[0.2em] mb-2 text-yellow-700 mt-6">Venue</strong>
                  <span className="text-lg">The Manila Hotel</span><br />
                  <span className="text-sm opacity-80">1 Rizal Park, Ermita, Manila</span>
                </div>
              </div>
              <div className="flex justify-center mt-10 relative">
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] border border-black/20 px-6 py-3 hover:bg-yellow-700 hover:text-white hover:border-yellow-700 transition-colors duration-500 rounded-sm"
                >
                  <MapPin size={14} /> View Location
                </a>
              </div>
            </motion.div>
          </div>
          
          {/* Animated Journey Timeline Section */}
          <div className="w-full max-w-4xl relative pt-12 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mb-20"
            >
              <h3 className="font-serif italic text-4xl text-gray-900">Program of Events</h3>
              <div className="h-[1px] w-16 bg-yellow-700/50 mx-auto mt-6"></div>
            </motion.div>

            <div ref={timelineRef} className="relative w-full max-w-3xl mx-auto px-4 md:px-0">
              {/* Background faded line */}
              <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[1px] bg-yellow-700/10 md:-translate-x-1/2"></div>
              
              {/* Animated active line */}
              <motion.div 
                className="absolute left-[24px] md:left-1/2 top-0 w-[1px] bg-gradient-to-b from-yellow-700/20 via-yellow-700 to-yellow-700/20 md:-translate-x-1/2 origin-top"
                style={{ height: lineHeight }}
              ></motion.div>

              <div className="flex flex-col gap-12 md:gap-24 relative">
                {timelineEvents.map((event, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <div key={index} className="flex flex-row md:justify-between items-center w-full relative">
                      
                      {/* Desktop Left Side / Mobile Hidden */}
                      <div className="hidden md:flex w-5/12 justify-end text-right pr-12">
                        {isEven && (
                          <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                          >
                            <span className="block text-sm font-bold tracking-widest text-yellow-700 mb-2">{event.time}</span>
                            <span className="block text-2xl font-serif italic text-gray-900 mb-1">{event.title}</span>
                            <span className="block text-xs uppercase opacity-60 tracking-[0.1em]">{event.location}</span>
                          </motion.div>
                        )}
                      </div>

                      {/* Center Dot */}
                      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-12 h-12 flex items-center justify-center z-10">
                        <motion.div 
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                          className="w-3 h-3 rounded-full bg-yellow-700 ring-4 ring-white shadow-sm"
                        ></motion.div>
                        <motion.div 
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1.5, opacity: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 1.5, delay: 0.2, repeat: Infinity }}
                          className="absolute w-4 h-4 rounded-full border border-yellow-700/50"
                        ></motion.div>
                      </div>

                      {/* Desktop Right Side / Mobile Visible */}
                      <div className="w-full pl-16 md:pl-12 md:w-5/12 flex justify-start text-left">
                        {(!isEven || true) && (
                          <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={isEven ? "md:hidden" : ""}
                          >
                            <span className="block text-sm font-bold tracking-widest text-yellow-700 mb-2">{event.time}</span>
                            <span className="block text-xl md:text-2xl font-serif italic text-gray-900 mb-1">{event.title}</span>
                            <span className="block text-[10px] md:text-xs uppercase opacity-60 tracking-[0.1em]">{event.location}</span>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dress Code Card - Envelope Animation */}
          <motion.div
             initial={{ opacity: 0, scale: 0.95, y: 40 }}
             whileInView={{ opacity: 1, scale: 1, y: 0 }}
             viewport={{ once: true, margin: "0px 0px -100px 0px" }}
             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
             className="w-full max-w-3xl bg-[#FAF9F6] p-8 md:p-16 shadow-lg border border-black/5 rounded-sm relative overflow-hidden"
          >
            {/* Animated Inner Border */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
              className="absolute top-3 left-3 right-3 bottom-3 border-[1px] border-yellow-700/20 pointer-events-none rounded-sm"
            ></motion.div>

            <div className="mb-10 relative rounded-sm overflow-hidden border border-black/5 h-80 md:h-96 bg-white">
                <img src={attireImg} alt="Sample Attire" className="w-full h-full object-contain object-center p-4" />
            </div>
            <p className="font-serif italic text-3xl md:text-4xl text-center text-gray-900 mb-4 relative">Attire</p>
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-center font-medium text-yellow-700 mb-6 relative">Formal / Black Tie Optional</p>
            <p className="font-serif italic text-lg text-gray-700 text-center mb-10 text-balance relative max-w-2xl mx-auto leading-relaxed">We kindly request our guests to dress in our color theme to make the evening even more special.</p>
            
            <div className="flex gap-6 justify-center relative">
              <div className="w-12 h-12 rounded-full bg-[#191970] shadow-md border-[3px] border-white ring-1 ring-black/5" title="Midnight Blue"></div>
              <div className="w-12 h-12 rounded-full bg-[#2C3E50] shadow-md border-[3px] border-white ring-1 ring-black/5" title="Navy"></div>
              <div className="w-12 h-12 rounded-full bg-[#F7E7CE] shadow-md border-[3px] border-white ring-1 ring-black/5" title="Champagne"></div>
              <div className="w-12 h-12 rounded-full bg-[#D4AF37] shadow-md border-[3px] border-white ring-1 ring-black/5" title="Gold"></div>
            </div>
          </motion.div>
        
        </div>
      </div>
    </section>
  );
}
