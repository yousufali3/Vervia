import React, { useState } from 'react';
import { Layout, Cpu, Globe, Eye, Check, ChevronRight, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceItem } from '../types';

interface ServicesProps {
  services: ServiceItem[];
}

export default function Services({ services }: ServicesProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getIconComponent = (iconName: string) => {
    const defaultClasses = "w-5 h-5 text-brand-cyan transition-transform duration-500 group-hover:scale-110";
    
    switch (iconName) {
      case 'Layout':
        return <Layout className={defaultClasses} />;
      case 'Cpu':
        return <Cpu className={defaultClasses} />;
      case 'Globe':
        return <Globe className={defaultClasses} />;
      case 'Eye':
        return <Eye className={defaultClasses} />;
      default:
        return <HelpCircle className={defaultClasses} />;
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-32 bg-obsidian-bg relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Editorial Subheader Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-cyan" />
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                STUDIO SPECIALTIES
              </span>
            </div>
            
            <h3 className="font-display-premium text-4xl sm:text-5xl text-white">
              Creative Practices<span className="text-brand-gold">.</span>
            </h3>
          </div>
          
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm ml-auto select-text">
              We specialize in the meticulous planning, rendering, and interaction architecture of high-fidelity volumetric products.
            </p>
          </div>
        </div>

        {/* Interactive Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const isExpanded = expandedId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                onClick={() => toggleExpand(service.id)}
                className={`group cursor-pointer p-8 rounded-2xl bg-obsidian-card border border-[#00ff87]/15 hover:border-[#00ff87]/45 transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                  isExpanded ? 'bg-obsidian-card border-[#00ff87]/45 cyan-glow' : 'hover:cyan-glow'
                }`}
              >
                {/* Micro Ambient Glow behind icons */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/[0.03] rounded-full pointer-events-none" />

                <div className="space-y-6">
                  {/* Row 1 Layout */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                      {getIconComponent(service.iconName)}
                    </div>
                    
                    <span className="text-[9px] font-mono tracking-widest text-[#f9bd15] bg-[#f9bd15]/10 px-2.5 py-1 rounded">
                      PRACTICE {(index + 1).toString().padStart(2, '0')}
                    </span>
                  </div>

                  {/* Title and Summary */}
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed select-text">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Expanding controls */}
                <div className="flex items-center space-x-1.5 text-[10px] font-mono tracking-widest uppercase text-brand-cyan group-hover:text-white mt-8 pt-4 border-t border-white/5">
                  <span>{isExpanded ? 'COLLAPSE SPECS' : 'VIEW PRACTICE MATRIX'}</span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                </div>

                {/* Slide down detailed specs using Framer Motion */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden mt-6"
                    >
                      <div className="space-y-6 pt-6 border-t border-white/10" onClick={(e) => e.stopPropagation()}>
                        <div className="space-y-2">
                          <p className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">Scope Description</p>
                          <p className="text-gray-300 text-xs leading-relaxed select-text">
                            {service.detailedDesc}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <p className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">Studio Deliverables</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.features.map((feature) => (
                              <div key={feature} className="flex items-start space-x-2">
                                <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-brand-cyan" />
                                <span className="text-gray-400 text-xs font-sans select-text">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
