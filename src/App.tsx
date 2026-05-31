import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { PROJECTS_DATA, TESTIMONIALS_DATA, SERVICES_DATA, TEAM_DATA } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Automatically update active nav header links on scroll using IntersectionObserver
  useEffect(() => {
    const sections = ['home', 'projects', 'services', 'about', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Perfect margin offsets for viewport interception
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // CTA button triggers
  const handleExploreClick = () => {
    setActiveSection('projects');
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLearnMoreClick = () => {
    setActiveSection('services');
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // If user types search, scroll down to projects section immediately if not there
    if (query && activeSection === 'home') {
      handleExploreClick();
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-bg text-white relative font-sans antialiased selection:bg-brand-cyan selection:text-obsidian-bg">
      {/* Dynamic Futuristic Header Navigation */}
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        onSearch={handleSearch}
      />

      {/* Main Container Modules */}
      <main>
        {/* Loping Video Hero Banner */}
        <Hero 
          onExploreClick={handleExploreClick} 
          onLearnMoreClick={handleLearnMoreClick} 
        />

        {/* Portfolio catalog section */}
        <div id="projects-anchor">
          <FeaturedProducts 
            projects={PROJECTS_DATA} 
            searchQuery={searchQuery} 
          />
        </div>

        {/* Client reviews panel */}
        <Testimonials testimonials={TESTIMONIALS_DATA} />

        {/* Dynamic expandable services section */}
        <Services services={SERVICES_DATA} />

        {/* Philosophy and team grid info */}
        <AboutUs team={TEAM_DATA} />

        {/* Interactive contact dashboard form */}
        <Contact />
      </main>

      {/* Cohesive design Footer */}
      <Footer onNavLinkClick={setActiveSection} />
    </div>
  );
}
