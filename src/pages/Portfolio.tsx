import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Timeline from '../components/Timeline';
import Contact from '../components/Contact';
import { Link, useLocation } from 'react-router-dom';

export default function Portfolio() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'auto' });
      }
    }
  }, [location.hash]);

  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        <div id="about"><About /></div>
        <div id="skills"><Skills /></div>
        <div id="timeline"><Timeline /></div>
        <div id="contact"><Contact /></div>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 flex flex-col items-center gap-6 bg-dark-bg/50 backdrop-blur-md">
        <div className="text-2xl font-display font-bold text-gradient">MUKESH.RAM</div>
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} Yenduri Mukesh Ram. All rights reserved.
        </p>
        <div className="flex gap-8">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })} className="text-xs uppercase tracking-widest text-white/30 hover:text-neon-blue transition-colors">Home</Link>
          <Link to="/#about" className="text-xs uppercase tracking-widest text-white/30 hover:text-neon-blue transition-colors">About</Link>
          <Link to="/projects" className="text-xs uppercase tracking-widest text-white/30 hover:text-neon-blue transition-colors">Projects</Link>
          <Link to="/#contact" className="text-xs uppercase tracking-widest text-white/30 hover:text-neon-blue transition-colors">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
