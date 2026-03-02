import { useEffect } from 'react';
import './App.css';

// Components
import Navigation from './components/Navigation';

// Effects
import MatrixRain from './components/effects/MatrixRain';
import RainEffect from './components/effects/RainEffect';
import ScanLines from './components/effects/ScanLines';

// Sections
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProductsSection from './components/sections/ProductsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/sections/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-cyber-dark text-white overflow-x-hidden">
      {/* Background Effects */}
      <MatrixRain />
      <RainEffect />
      <ScanLines />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative z-10">
        <section id="hero">
          <HeroSection />
        </section>
        
        <section id="about">
          <AboutSection />
        </section>
        
        <section id="products">
          <ProductsSection />
        </section>
        
        <section id="contact">
          <ContactSection />
        </section>
        
        <Footer />
      </main>

      {/* Global ambient effects */}
      <div 
        className="fixed inset-0 pointer-events-none z-5"
        style={{
          background: `
            radial-gradient(ellipse at 20% 80%, rgba(0, 240, 255, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(255, 0, 160, 0.05) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  );
}

export default App;
