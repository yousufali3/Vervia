import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Folder, Layers, Calendar, User, LayoutGrid, X, Check, Globe, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface FeaturedProductsProps {
  projects: Project[];
  searchQuery: string;
}

export default function FeaturedProducts({ projects, searchQuery }: FeaturedProductsProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Virtual Spaces', 'Custom Solutions', 'Interactive Designs', 'Conceptual'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeFilter === 'All' || project.category === activeFilter;
    const matchesSearch = searchQuery === '' || 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const closeModal = () => setSelectedProject(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const modalPortal = createPortal(
    <AnimatePresence>
      {selectedProject && (
        <>
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md"
            onClick={closeModal}
            aria-hidden="true"
          />

          <motion.div
            key="project-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-24 bottom-6 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-4xl z-[101] flex flex-col rounded-2xl border border-white/10 bg-obsidian-card shadow-[0_24px_80px_rgba(0,0,0,0.6)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Sticky header — always visible, never hidden by navbar */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.06] bg-obsidian-card/95 backdrop-blur-md">
          <div className="min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan truncate">
              {selectedProject.category}
            </p>
            <h5 id="project-modal-title" className="font-display text-lg sm:text-xl font-bold text-white truncate">
              {selectedProject.title}
            </h5>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-brand-cyan/10 border border-white/10 hover:border-brand-cyan/40 text-white hover:text-brand-cyan cursor-pointer transition-all duration-200"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">Close</span>
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="relative h-56 sm:h-64 w-full">
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-card via-obsidian-card/20 to-transparent" />
            <div className="absolute bottom-5 left-5 sm:left-8">
              <p className="text-gray-300 text-sm">{selectedProject.subtitle}</p>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-white/5">
              <div className="flex items-center space-x-3">
                <User className="w-4 h-4 text-brand-gold shrink-0" />
                <div>
                  <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">Client partner</p>
                  <p className="text-white text-xs font-semibold">{selectedProject.client}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-4 h-4 text-white/50 shrink-0" />
                <div>
                  <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">Render Year</p>
                  <p className="text-white text-xs font-semibold">{selectedProject.year}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Layers className="w-4 h-4 text-brand-cyan shrink-0" />
                <div>
                  <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">Compiler Engine</p>
                  <p className="text-white text-xs font-semibold">{selectedProject.stats.engine}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h6 className="text-[11px] font-mono tracking-widest text-brand-gold uppercase mb-2">Project Overview</h6>
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line select-text">
                    {selectedProject.detailedDescription}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-obsidian-bg p-6 rounded-2xl border border-brand-cyan/25">
                  <div className="space-y-1">
                    <p className="text-white/60 text-[10px] font-mono tracking-widest uppercase font-semibold">The Challenge</p>
                    <p className="text-gray-400 text-xs leading-relaxed select-text">{selectedProject.challenge}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-brand-cyan text-[10px] font-mono tracking-widest uppercase font-semibold">Atelier Blueprint</p>
                    <p className="text-gray-300 text-xs leading-relaxed select-text">{selectedProject.solution}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="bg-obsidian-bg p-6 rounded-2xl border border-brand-cyan/25 space-y-4">
                  <p className="text-white text-[10px] font-mono tracking-widest uppercase font-semibold">System Metrics</p>
                  <div className="space-y-3 font-sans text-xs">
                    <div>
                      <span className="text-gray-500">Platform Specs:</span>
                      <p className="text-gray-300 font-medium mt-0.5">{selectedProject.stats.platform}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Cycle Duration:</span>
                      <p className="text-gray-300 font-medium mt-0.5">{selectedProject.stats.timeline}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-white text-[10px] font-mono tracking-widest uppercase font-semibold">Product Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-gray-400 text-[10px] font-mono bg-white/5 border border-white/5 px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );

  return (
    <section id="projects" className="py-32 bg-obsidian-bg relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Editorial Subheader Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full" />
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                STUDIO WORKS
              </span>
            </div>
            
            <h3 className="font-display-premium text-4xl sm:text-5xl md:text-6xl text-white">
              Spatially Curated <br />Portfolio<span className="text-brand-gold">.</span>
            </h3>
          </div>
          
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm ml-auto select-text">
              A detailed cross-section of our architectural walkthroughs, industrial operation training rigs, and responsive WebGL volumetric portals.
            </p>
          </div>
        </div>

        {/* Minimal Category Toolbar styled as slanted gaming buttons from the image */}
        <div className="flex flex-wrap items-center gap-3 border-b border-brand-cyan/10 pb-8 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-3 text-[10px] font-mono font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer cyber-cut ${
                activeFilter === cat
                  ? 'bg-brand-cyan text-black font-extrabold shadow-lg shadow-brand-cyan/20'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Canvas */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-white/5 border border-white/5 rounded-3xl">
            <LayoutGrid className="w-8 h-8 text-gray-650 mx-auto mb-4" />
            <p className="text-gray-400 font-mono text-[11px] uppercase tracking-wider">No spatial files matched your search filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, delay: index * 0.05, cubicBezier: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer relative bg-obsidian-card border border-brand-cyan/15 rounded-2xl overflow-hidden hover:border-brand-cyan/45 hover:cyan-glow transition-all duration-500 shadow-2xl flex flex-col justify-between h-[30rem]"
                >
                  {/* Photo Overlay */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-[0.55]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35" />
                  </div>

                  {/* Corner indicator button styled like high-end art site index */}
                  <div className="absolute top-6 right-6 z-10 w-9 h-9 rounded-full bg-obsidian-bg/85 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 group-hover:text-brand-cyan group-hover:border-brand-cyan/40 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  {/* Internal Contents Top Block */}
                  <div className="p-8 z-10 pointer-events-none mt-auto space-y-3">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/25 px-2.5 py-1 rounded">
                      {project.category}
                    </span>
                    <h4 className="font-display text-2xl text-white font-bold tracking-tight mt-1 group-hover:text-brand-cyan transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-gray-400 text-xs font-mono tracking-wider">
                      {project.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {modalPortal}

      </div>
    </section>
  );
}
