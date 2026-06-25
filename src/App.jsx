import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Impact from './components/Impact';
import Achievements from './components/Achievements';
import ExecutiveCapabilities from "./components/ExecutiveCapabilities";
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    // 1. Ambient Cursor Glow Tracking
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 2. Scroll Reveal observer
    const revealCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -50px 0px'
    });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      revealElements.forEach((el) => revealObserver.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Subtle warm gold ambient halo follow glow */}
      <div 
        className="cursor-glow" 
        style={{ 
          left: `${mousePos.x}px`, 
          top: `${mousePos.y}px` 
        }}
      ></div>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        
        <section id="impact" className="alt-bg" style={{ paddingBottom: '3.5rem' }}>
          <div className="section-inner">
            <Impact />
          </div>
        </section>

        <Achievements />
        <ExecutiveCapabilities />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
