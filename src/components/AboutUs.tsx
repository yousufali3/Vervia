import React from 'react';
import { Sparkles, Trophy, Users, Shield, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { TeamMember } from '../types';

interface AboutUsProps {
  team: TeamMember[];
}

export default function AboutUs({ team }: AboutUsProps) {
  const stats = [
    { value: '40+', label: 'Blueprints Commissioned' },
    { value: '10M+', label: 'Volumetric Renders' },
    { value: '99.8%', label: 'Simulation Fidelity' },
    { value: '3★', label: 'LVM design laureates' },
  ];

  return (
    <section id="about" className="py-32 bg-obsidian-bg relative">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-brand-cyan/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Editorial Subheader Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase font-bold">
                THE STUDIO ATELIER
              </span>
            </div>
            
            <h3 className="font-display-premium text-4xl sm:text-5xl text-white">
              Sensing Space<span className="text-brand-gold font-black">.</span>
            </h3>
          </div>
          
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm ml-auto select-text">
              We are generalists, graphics programmers, and biomechanics researchers mapping complex human sensory interactions to standalone VR matrices.
            </p>
          </div>
        </div>

        {/* Narrative & Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          <div className="lg:col-span-6 space-y-6 text-[#cbcbcb] text-sm sm:text-base leading-relaxed select-text">
            <p className="font-semibold text-white">
              Vervia was founded in the collision of physical architecture and game-engine compilation pipelines.
            </p>
            <p>
              We believe spatial systems should feel tactile. Whether strolling through a proposed volumetric office floor plan or practicing critical flight procedures inside high-end training nodes, the illusion of presence relies on light, physical weight, and millisecond haptic timings.
            </p>
            <p>
              By handmoulding WebGL structures, compiling proprietary Draco coordinate compression filters, and evaluating interactive visual latency guidelines, we help global enterprises bring safe, durable spatial products to market without complex device installations.
            </p>
          </div>

          <div className="lg:col-span-1" />

          {/* Elegant Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 w-full">
            {stats.map((stat) => (
              <div 
                key={stat.label}
                className="p-6 rounded-2xl bg-obsidian-card border border-brand-cyan/15 hover:border-brand-cyan/35 hover:cyan-glow transition-all duration-300 flex flex-col justify-between"
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-brand-gold leading-none mb-4 select-text">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-[10px] font-mono tracking-widest uppercase leading-snug select-text">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Team bios */}
        <div className="space-y-12">
          <div className="border-b border-brand-cyan/15 pb-4">
            <h4 className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">Atelier Principals</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-obsidian-card border border-brand-cyan/15 rounded-2xl overflow-hidden hover:border-brand-cyan/45 hover:cyan-glow transition-all duration-300 flex flex-col"
              >
                {/* Image container styled beautifully with fine B&W filters that transform to sleek color on hover */}
                <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-900 border-b border-white/5">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500"
                  />
                </div>

                {/* Info block */}
                <div className="p-6 space-y-4">
                  <div>
                    <h5 className="text-white font-bold text-base tracking-tight">{member.name}</h5>
                    <p className="text-brand-gold text-[10px] font-mono tracking-widest uppercase mt-0.5">{member.role}</p>
                  </div>

                  <p className="text-gray-405 text-xs font-sans leading-relaxed select-text">
                    {member.bio}
                  </p>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono tracking-widest text-gray-500">
                    <span>FOCUS SPECS:</span>
                    <span className="text-gray-300 font-medium select-text">{member.specialty}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
