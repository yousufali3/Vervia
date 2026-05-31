import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-32 bg-obsidian-bg border-y border-[#00ff87]/15 relative overflow-hidden">
      {/* Background elegant lighting (soft/understated) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-gold/5 rounded-full blur-[130px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Editorial Subheader Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase font-bold">
                COLLABORATIONS
              </span>
            </div>
            
            <h3 className="font-display-premium text-4xl sm:text-5xl text-white">
              Client Echoes<span className="text-brand-gold font-black shadow-brand-gold">.</span>
            </h3>
          </div>
          
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm ml-auto select-text">
              Honest critiques from product leads, creative directors, and systems architects who co-create spatial realities with our studio.
            </p>
          </div>
        </div>

        {/* Desktop Presentation - Sleek Magazine Layout */}
        <div className="hidden lg:grid grid-cols-3 gap-8 items-stretch pt-4">
          {testimonials.map((test, index) => {
            const isFeatured = index === 1;
            
            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl bg-obsidian-card border flex flex-col justify-between transition-all duration-300 ${
                  isFeatured 
                    ? 'border-brand-gold/35 shadow-2xl relative gold-glow group scale-[1.03]' 
                    : 'border-[#00ff87]/15 hover:border-[#00ff87]/35 hover:cyan-glow'
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 left-8 px-4 py-1 bg-brand-gold text-black font-mono font-black text-[9px] uppercase tracking-widest rounded-full shadow-lg">
                    FEATURED CO-CREATOR
                  </span>
                )}

                <div className="space-y-6">
                  {/* Testimonial Quote Icon */}
                  <div className="flex items-center justify-between">
                    <Quote className={`w-6 h-6 ${isFeatured ? 'text-brand-gold' : 'text-[#00ff87]'}`} />
                    {/* Tiny Elegant Star ratings */}
                    <div className="flex space-x-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 fill-current ${isFeatured ? 'text-brand-gold' : 'text-gray-500'}`} />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed select-text italic">
                    "{test.text}"
                  </p>
                </div>

                {/* Profile Meta Frame */}
                <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-brand-cyan/10">
                  <img
                    src={test.avatar}
                    alt={test.author}
                    referrerPolicy="no-referrer"
                    className={`w-10 h-10 rounded-full object-cover border ${isFeatured ? 'border-brand-gold' : 'border-[#00ff87]/30'}`}
                  />
                  <div>
                    <h5 className="text-white font-semibold text-xs tracking-wide">{test.author}</h5>
                    <p className="text-gray-550 text-[9px] font-mono tracking-widest uppercase mt-0.5">{test.role}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile & Tablet - Refined Touch Navigation */}
        <div className="lg:hidden relative max-w-xl mx-auto pt-4">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-obsidian-card/45 p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Quote className="w-6 h-6 text-brand-gold/60" />
                    <div className="flex space-x-1">
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current text-brand-gold" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-200 text-sm leading-relaxed select-text italic">
                    "{testimonials[activeIndex].text}"
                  </p>
                </div>

                <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-white/5">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].author}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-brand-gold/50"
                  />
                  <div>
                    <h5 className="text-white font-semibold text-xs">{testimonials[activeIndex].author}</h5>
                    <p className="text-gray-500 text-[9px] font-mono tracking-widest uppercase mt-0.5">{testimonials[activeIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls button block */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:text-brand-cyan hover:border-brand-cyan cursor-pointer transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex space-x-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-350 ${
                    activeIndex === i ? 'bg-brand-cyan w-5' : 'bg-gray-700'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:text-brand-cyan hover:border-brand-cyan cursor-pointer transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
