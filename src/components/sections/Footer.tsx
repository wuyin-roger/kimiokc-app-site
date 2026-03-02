import { Github, Twitter, Youtube, Instagram } from 'lucide-react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  useMobileDetect();
  
  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Instagram, href: '#', label: 'Instagram' }
  ];

  const footerLinks = [
    {
      title: 'PRODUCTS',
      links: ['Neural Interface', 'Optical Eye', 'Cyber Arm', 'Holo Device']
    },
    {
      title: 'SERVICES',
      links: ['Installation', 'Maintenance', 'Upgrade', 'Support']
    },
    {
      title: 'COMPANY',
      links: ['About Us', 'News', 'Careers', 'Contact']
    }
  ];

  return (
    <footer className="relative w-full py-10 md:py-16 px-4 md:px-8 border-t border-white/10">
      {/* Background glow */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(0, 240, 255, 0.1) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
              <div 
                className="w-8 h-8 md:w-10 md:h-10 border-2 border-cyber-cyan rotate-45 flex items-center justify-center"
                style={{ boxShadow: '0 0 15px #00F0FF' }}
              >
                <div className="w-3 h-3 md:w-4 md:h-4 bg-cyber-cyan" />
              </div>
              <div>
                <div className="font-orbitron text-lg md:text-xl font-bold text-white tracking-wider">
                  NEO-TOKYO
                </div>
                <div className="font-rajdhani text-[10px] md:text-xs text-cyber-cyan tracking-[0.3em]">
                  NEURAL LINK
                </div>
              </div>
            </div>
            
            <p className="font-rajdhani text-sm md:text-base text-white/60 mb-4 md:mb-6 max-w-sm">
              The bridge between humanity and the digital world. In Neo-Tokyo, we create the future.
            </p>

            {/* Social Links */}
            <div className="flex gap-2 md:gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 border border-white/10 
                    flex items-center justify-center
                    hover:border-cyber-cyan hover:bg-cyber-cyan/10 
                    hover:text-cyber-cyan transition-all duration-300 active:scale-95"
                >
                  <social.icon className="w-4 h-4 md:w-5 md:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group, index) => (
            <div key={index}>
              <h4 className="font-orbitron text-xs md:text-sm font-bold text-white mb-3 md:mb-4 tracking-wider">
                {group.title}
              </h4>
              <ul className="space-y-1.5 md:space-y-2">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#"
                      className="font-rajdhani text-sm md:text-base text-white/60 hover:text-cyber-cyan 
                        transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row 
          items-center justify-between gap-3 md:gap-4">
          <div className="font-mono text-[10px] md:text-xs text-white/40 text-center md:text-left">
            <span className="text-cyber-cyan">&gt;</span> {currentYear} NEO-TOKYO NEURAL LINK. 
            ALL RIGHTS RESERVED.
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <a href="#" className="font-mono text-[10px] md:text-xs text-white/40 hover:text-cyber-cyan transition-colors">
              PRIVACY
            </a>
            <a href="#" className="font-mono text-[10px] md:text-xs text-white/40 hover:text-cyber-cyan transition-colors">
              TERMS
            </a>
            <div className="flex items-center gap-1.5 md:gap-2">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-cyber-green rounded-full animate-pulse" />
              <span className="font-mono text-[10px] md:text-xs text-cyber-green">SYSTEM ONLINE</span>
            </div>
          </div>
        </div>

        {/* Decorative corner */}
        <div className="absolute bottom-0 right-0 w-20 md:w-32 h-20 md:h-32 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-full h-[1px] bg-gradient-to-l from-cyber-cyan/50 to-transparent" />
          <div className="absolute bottom-0 right-0 h-full w-[1px] bg-gradient-to-t from-cyber-cyan/50 to-transparent" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
