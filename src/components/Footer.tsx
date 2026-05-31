import React, { useState } from 'react';
import { Eye, Mail, Send, Check } from 'lucide-react';

interface FooterProps {
  onNavLinkClick: (sectionId: string) => void;
}

export default function Footer({ onNavLinkClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2500);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-obsidian-bg border-t border-[#00ff87]/15 py-20 relative overflow-hidden">
      {/* Background soft ambient blur */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-brand-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#00ff87]/15">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-6">
            <div 
              onClick={() => {
                onNavLinkClick('home');
                const el = document.getElementById('home');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Eye className="w-3 h-3 text-brand-cyan" />
              </div>
              <span className="font-display text-base font-bold tracking-widest text-white uppercase">Vervia<span className="text-brand-gold">.</span></span>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              An elite spatial design and WebGL development agency. We craft custom structural mockups, virtual immersive training environments, and lightweight 3D browser ecosystems for forward-thinking clients.
            </p>

            {/* Premium, clean links instead of larp nodes */}
            <div className="flex space-x-6 pt-2 font-mono text-[10px] tracking-widest uppercase">
              <a href="#instagram" className="text-gray-500 hover:text-brand-cyan transition-colors">
                Instagram
              </a>
              <a href="#linkedin" className="text-gray-500 hover:text-brand-cyan transition-colors">
                LinkedIn
              </a>
              <a href="#journal" className="text-gray-500 hover:text-brand-gold transition-colors">
                Atelier Journal
              </a>
            </div>
          </div>

          {/* Site index links */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-white text-[11px] font-mono uppercase tracking-widest font-bold">Atelier Index</h5>
            <ul className="space-y-3 font-mono text-[10px] tracking-widest uppercase">
              {['home', 'projects', 'services', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      onNavLinkClick(item);
                      const el = document.getElementById(item);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="text-gray-400 hover:text-brand-cyan transition-colors cursor-pointer"
                  >
                    {item === 'about' ? 'About us' : item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Fine Newsletter Subscription box */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-white text-[11px] font-mono uppercase tracking-widest font-bold">Studio Bulletins</h5>
            <p className="text-gray-400 text-xs leading-relaxed">
              Subscribe to receive our seasonal spatial portfolios, graphics optimization logs, and conceptual WebGL studies.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
              <div className="flex items-center relative">
                <input
                  type="email"
                  required
                  placeholder="newsletter@vervia-spatial.design"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed}
                  className="w-full bg-[#101620] text-xs text-white placeholder-gray-500 px-4 py-3 pr-12 border border-[#00ff87]/20 rounded-full focus:outline-none focus:border-brand-cyan transition-all disabled:opacity-50"
                />
                
                <button
                  type="submit"
                  disabled={subscribed}
                  placeholder="Subscribe"
                  className="absolute right-1.5 p-2 bg-brand-cyan hover:bg-white text-obsidian-bg rounded-full cursor-pointer transition-all disabled:opacity-50 flex items-center justify-center w-8 h-8"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3" />}
                </button>
              </div>

              {subscribed && (
                <p className="text-brand-gold font-mono text-[9px] uppercase tracking-widest">
                  Thank you. Your address is registered in our archives.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Brand Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-550 font-mono uppercase tracking-widest gap-4">
          <p>© {currentYear} VERVIA SPATIAL DESIGN. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-brand-cyan transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-brand-cyan transition-colors">Terms of Atelier</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
