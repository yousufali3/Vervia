import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, Landmark, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Virtual Spaces',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate real high-fidelity secure mail delivery API
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', projectType: 'Virtual Spaces', message: '' });
      
      // Auto dismiss success window
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-32 bg-obsidian-bg relative">
      <div className="absolute bottom-0 right-1/4 w-[35rem] h-[35rem] bg-brand-gold/4 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Editorial Subheader Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full" />
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                INQUIRY & COMMISSIONS
              </span>
            </div>
            
            <h3 className="font-display-premium text-4xl sm:text-5xl text-white">
              Initiate Project<span className="text-brand-gold">.</span>
            </h3>
          </div>
          
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm ml-auto select-text">
              Collaborate on custom volumetric software, premium real estate spatial models, or high-fidelity operator trainers.
            </p>
          </div>
        </div>

        {/* Dynamic Split Screen Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Client Intake Form */}
          <div className="lg:col-span-7 bg-obsidian-card border border-[#00ff87]/15 rounded-2xl p-8 sm:p-10 shadow-2xl hover:cyan-glow transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name-input" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">
                    Corporate Representative Name
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Elena Rostova"
                    className="w-full bg-[#101620] text-sm text-white px-4 py-3 border border-brand-cyan/15 rounded-xl focus:outline-none focus:border-brand-cyan transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email-input" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">
                    Business Email Coordinate
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="elena@rostova.design"
                    className="w-full bg-[#101620] text-sm text-white px-4 py-3 border border-brand-cyan/15 rounded-xl focus:outline-none focus:border-brand-cyan transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="projectType-select" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">
                  Atelier Practice Scope
                </label>
                <select
                  id="projectType-select"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-[#101620] text-sm text-white px-4 py-3 border border-brand-cyan/15 rounded-xl focus:outline-none focus:border-brand-cyan transition-colors cursor-pointer"
                >
                  <option value="Virtual Spaces">Spatial Architecture & Blueprints</option>
                  <option value="Custom Solutions">Simulator Rigs & Operators</option>
                  <option value="Interactive Designs">Responsive WebGL Portals & Shaders</option>
                  <option value="Conceptual">Speculative Media Research</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message-textarea" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">
                  Detailed Thesis of Inquiry
                </label>
                <textarea
                  id="message-textarea"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about the physical site, dimensions, haptic matrices, or procedural specs you expect..."
                  className="w-full bg-[#101620] text-sm text-gray-300 px-4 py-3 border border-brand-cyan/15 rounded-xl focus:outline-none focus:border-brand-cyan transition-colors resize-none leading-relaxed"
                />
              </div>

              {/* Status responses wrapper */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-10 py-4.5 font-mono text-[11px] tracking-widest uppercase cursor-pointer bg-brand-cyan text-obsidian-bg font-extrabold transition-all duration-300 hover:scale-[1.05] active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 cyber-cut shadow-md shadow-brand-cyan/25"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-obsidian-bg border-t-transparent rounded-full animate-spin" />
                      <span>transmitting data...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex items-center space-x-2 text-brand-gold text-[10px] font-mono uppercase tracking-wider font-bold"
                    >
                      <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                      <span>Inquiry transmitted. In grace, Vervia.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </div>

          {/* Right Block: Atelier Location Metadata Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-obsidian-card border border-[#00ff87]/15 rounded-2xl p-8 sm:p-10 hover:cyan-glow transition-all duration-500">
            <div className="space-y-8">
              <div>
                <h4 className="text-[11px] font-mono tracking-widest text-brand-gold uppercase font-bold mb-2">Location Coordinates</h4>
                <p className="text-gray-400 text-xs sm:text-sm select-text leading-relaxed">
                  We maintain a physical research lab nestled inside standard creative design quarters. Stop by or request spatial teleport access parameters.
                </p>
              </div>

              {/* Direct coordinates list items */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-brand-cyan animate-pulse" />
                  </div>
                  <div>
                    <span className="text-gray-500 text-[9px] font-mono uppercase tracking-widest">Global Headquarters</span>
                    <p className="text-white text-xs font-semibold select-text mt-0.5">Grand Canal Quay, Tech Hub, Dublin 2, Ireland</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-gray-500 text-[9px] font-mono uppercase tracking-widest">General Inquiries</span>
                    <p className="text-brand-cyan text-xs font-mono select-text mt-0.5 hover:underline decoration-brand-cyan/40">atelier@vervia-spatial.design</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-gray-500 text-[9px] font-mono uppercase tracking-widest">Interactive Video Intake</span>
                    <p className="text-white text-xs font-semibold select-text mt-0.5">+353 (1) 829-3382</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-cyan/15">
              <div className="flex items-center space-x-2">
                <Landmark className="w-4 h-4 text-brand-gold animate-bounce" />
                <span className="text-gray-500 text-[9px] font-mono uppercase tracking-widest select-none">Vervia Spatial Computing Lab Co.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
