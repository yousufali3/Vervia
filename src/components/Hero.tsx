import React, { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Compass, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
  onLearnMoreClick: () => void;
}

export default function Hero({ onExploreClick, onLearnMoreClick }: HeroProps) {
  const videoUrl = 'https://res.cloudinary.com/dkkuh5iig/video/upload/v1780227530/mp__The_generated_video_on_user_s_topic_is_ready_for_viewing_afwblr.mp4';
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.autoplay = true;
      video.playsInline = true;
      
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Autoplay initiated bypass security block or waiting for guest tap:', err);
        });
      }
    }
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian-bg"
    >
      {/* Immersive Cinematic Background Video Container - full screen under transparent navbar */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1200&auto=format&fit=crop"
          className="w-full h-full object-cover scale-[1.01] brightness-[0.70] contrast-[1.1]"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        {/* Soft, beautiful shading grids to ensure flawless readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-bg via-obsidian-bg/20 to-transparent z-10" />
        <div className="absolute inset-0 bg-obsidian-bg/10 z-10" />
      </div>

      {/* Avant-garde Ambient Glow Nodes (delicate, low opacity) */}
      <div className="absolute top-[15%] left-[10%] w-[35rem] h-[35rem] bg-brand-cyan/5 rounded-full blur-[120px] z-10 animate-pulse-glow" />
      <div className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] bg-brand-gold/4 rounded-full blur-[140px] z-10 animate-pulse-glow" style={{ animationDelay: '3s' }} />

      {/* Massive Architectural Typography Watermark "Vervia" - Exudes luxury scale */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 select-none overflow-hidden">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.12, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="text-[17vw] font-display font-extrabold uppercase text-white leading-none tracking-tight text-center"
        >
          {/* Vervia */}
        </motion.h1>
      </div>

      {/* Primary Hero Layout (z-20 sits clearly in front of all background visual layers) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-20 min-h-screen flex flex-col justify-end pb-24 pt-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end w-full">
          
          {/* Left Column: Title and interactive actions closely modeled on the user's mockup image */}
          <div className="md:col-span-6 flex flex-col items-start text-left space-y-6">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl sm:text-3xl lg:text-4xl text-white font-semibold tracking-tight leading-snug"
            >
              Discover Innovation in <span className="text-brand-cyan drop-shadow-[0_0_15px_rgba(0,255,135,0.4)] font-bold">VR Design</span>
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-row items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onExploreClick}
                className="px-8 py-3.5 font-sans text-xs tracking-wider uppercase bg-[#00ff87] text-obsidian-bg font-bold cursor-pointer transition-all duration-300 hover:scale-[1.05] active:scale-95 shadow-lg shadow-brand-cyan/25 cyber-cut hover:brightness-110"
              >
                Explore Now
              </button>

              <button
                onClick={onLearnMoreClick}
                className="px-8 py-3.5 font-sans text-xs tracking-wider uppercase border border-brand-cyan/30 text-brand-cyan font-bold bg-brand-cyan/5 hover:bg-brand-cyan/15 cursor-pointer transition-all duration-300 hover:scale-[1.05] active:scale-95 cyber-cut"
              >
                Learn More
              </button>
            </motion.div>
          </div>

          {/* Center Column Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Right Column: Statement exactly matching the layout of the mockup image */}
          <div className="md:col-span-5 flex flex-col items-start md:items-end text-left md:text-right space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-slate-300 font-medium text-sm sm:text-base lg:text-lg leading-relaxed select-text tracking-wide"
            >
              Expanding boundaries through Immersive experiences
            </motion.p>
          </div>

        </div>
      </div>
    </section>
  );
}
