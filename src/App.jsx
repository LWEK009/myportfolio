import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen transition-colors duration-500">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="py-20 px-6 border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-3xl font-black text-gradient mb-4 leading-none uppercase tracking-tighter">Hazem A.</span>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Building the future of digital experiences.</p>
          </div>

          <div className="flex gap-10">
            <a href="https://github.com/LWEK009" target="_blank" rel="noopener noreferrer" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/hazem-abdelouakil" target="_blank" rel="noopener noreferrer" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">LinkedIn</a>
          </div>

          <div className="text-[10px] font-bold text-slate-300 dark:text-slate-800 uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} All Rights Reserved
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
