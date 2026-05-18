/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import IntroScreen from './components/IntroScreen';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import OurStory from './components/OurStory';
import Gallery from './components/Gallery';
import Entourage from './components/Entourage';
import EventDetails from './components/EventDetails';
import VideoSection from './components/VideoSection';
import RSVPSection from './components/RSVPSection';
import FinalMessage from './components/FinalMessage';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [entered, setEntered] = useState(false);
  const finalMessageRef = useRef<HTMLDivElement>(null);
  const isFinalMessageInView = useInView(finalMessageRef, { amount: 0.3 });

  return (
    <div className="min-h-screen selection:bg-white/20">
      <div className="atmosphere"></div>
      
      <MusicPlayer shouldPlay={entered} fadeOut={isFinalMessageInView} />

      <AnimatePresence mode="wait">
        {!entered ? (
          <IntroScreen key="intro" onEnter={() => {
            const audio = document.querySelector('audio');
            if (audio) {
              audio.volume = 0.3;
              audio.play().catch(e => console.error("Audio block:", e));
            }
            setEntered(true);
          }} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="flex flex-col"
          >
            <NavBar />
            <HeroSection />
            <OurStory />
            <Gallery />
            <Entourage />
            <EventDetails />
            <VideoSection />
            <RSVPSection />
            <div ref={finalMessageRef}>
              <FinalMessage />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
