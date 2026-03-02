import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useMobileDetect();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PRODUCTS', href: '#products' },
    { label: 'CONTACT', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-cyber-dark/90 backdrop-blur-lg border-b border-cyber-cyan/20' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <a 
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="flex items-center gap-2 group"
            >
              <div 
                className="w-5 h-5 md:w-6 md:h-6 border border-cyber-cyan rotate-45 transition-all
                  group-hover:shadow-[0_0_10px_#00F0FF]"
              />
              <span className="font-orbitron text-xs md:text-sm font-bold text-white tracking-wider
                group-hover:text-cyber-cyan transition-colors">
                NEO-TOKYO
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="relative font-rajdhani text-sm text-white/70 hover:text-cyber-cyan 
                    transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyber-cyan 
                    group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button className="relative px-3 py-1.5 font-orbitron text-xs font-bold
                border border-cyber-cyan/50 text-cyber-cyan
                hover:bg-cyber-cyan/10 hover:border-cyber-cyan
                transition-all duration-300">
                <span className="absolute top-0 left-0 w-1 h-1 bg-cyber-cyan" />
                <span className="absolute top-0 right-0 w-1 h-1 bg-cyber-cyan" />
                <span className="absolute bottom-0 left-0 w-1 h-1 bg-cyber-cyan" />
                <span className="absolute bottom-0 right-0 w-1 h-1 bg-cyber-cyan" />
                CONNECT
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-white active:scale-95 transition-transform"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div 
          className="absolute inset-0 bg-cyber-dark/98 backdrop-blur-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        <div className="relative h-full flex flex-col items-center justify-center gap-6">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className="font-orbitron text-xl text-white hover:text-cyber-cyan transition-colors active:scale-95"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {link.label}
            </a>
          ))}
          
          <button className="mt-6 px-8 py-3 font-orbitron font-bold text-sm
            border border-cyber-cyan text-cyber-cyan
            hover:bg-cyber-cyan/10 transition-all active:scale-95">
            CONNECT
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
