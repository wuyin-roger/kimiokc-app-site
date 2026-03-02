import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Eye, Zap, Shield } from 'lucide-react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useMobileDetect();

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const stats = statsRef.current;
    
    if (!section || !content || !stats) return;

    const triggers: ScrollTrigger[] = [];

    const contentTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          content.querySelectorAll('.reveal-item'),
          { y: 40, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.6, 
            stagger: isMobile ? 0.1 : 0.15,
            ease: 'power2.out'
          }
        );
      },
      once: true
    });
    triggers.push(contentTrigger);

    const statsTrigger = ScrollTrigger.create({
      trigger: stats,
      start: 'top 85%',
      onEnter: () => {
        const counters = stats.querySelectorAll('.counter');
        counters.forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-target') || '0');
          gsap.fromTo(
            counter,
            { innerText: 0 },
            {
              innerText: target,
              duration: isMobile ? 1.5 : 2,
              ease: 'power2.out',
              snap: { innerText: 1 },
              onUpdate: function() {
                const val = Math.round(parseFloat(counter.textContent || '0'));
                counter.textContent = val.toString();
              }
            }
          );
        });
      },
      once: true
    });
    triggers.push(statsTrigger);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, [isMobile]);

  const features = [
    {
      icon: Cpu,
      title: 'NEURAL INTERFACE',
      desc: 'Direct brain connection technology',
      color: '#00F0FF'
    },
    {
      icon: Eye,
      title: 'AUGMENTED VISION',
      desc: 'AR/VR immersive experience',
      color: '#FF00A0'
    },
    {
      icon: Zap,
      title: 'LIGHTNING SPEED',
      desc: 'Quantum communication network',
      color: '#00FF41'
    },
    {
      icon: Shield,
      title: 'SECURE ENCRYPTION',
      desc: 'Neural network protection',
      color: '#8B00FF'
    }
  ];

  const stats = [
    { value: 2088, label: 'YEAR', suffix: '' },
    { value: 99, label: 'UPTIME', suffix: '%' },
    { value: 24, label: 'SUPPORT', suffix: '/7' }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen py-16 md:py-24 px-4 md:px-8"
    >
      {/* Background grid */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: isMobile ? '30px 30px' : '50px 50px',
        }}
      />

      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 md:mb-16">
          <div className="reveal-item flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
            <div className="w-8 md:w-12 h-[2px] bg-cyber-cyan" />
            <span className="font-mono text-cyber-cyan text-xs md:text-sm tracking-widest">
              SYSTEM.INFO
            </span>
          </div>
          
          <h2 className="reveal-item font-orbitron text-2xl sm:text-3xl md:text-6xl font-bold mb-2 md:mb-4">
            <span className="text-white">NEURAL </span>
            <span className="neon-text">LINK</span>
          </h2>
          
          <p className="reveal-item font-orbitron text-base sm:text-lg md:text-2xl text-cyber-pink tracking-wider">
            CONNECT THE FUTURE
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-10 md:mb-16">
          {/* Left: Description */}
          <div className="reveal-item space-y-4 md:space-y-6">
            <p className="font-rajdhani text-sm md:text-lg text-white/80 leading-relaxed">
              In the neon-lit Neo-Tokyo, neural connection is the key to survival. 
              We provide cutting-edge neural interface technology that seamlessly 
              merges human consciousness with the digital world.
            </p>
            
            <p className="font-rajdhani text-sm md:text-lg text-white/60 leading-relaxed">
              From augmented reality vision to direct neural interfaces, our technology 
              is redefining the relationship between humans and machines.
            </p>

            {/* Terminal-style box */}
            <div className="mt-6 md:mt-8 p-3 md:p-4 bg-black/50 border border-cyber-green/30 rounded font-mono text-xs md:text-sm">
              <div className="flex items-center gap-2 mb-2 text-cyber-green/60">
                <span>$</span>
                <span className="animate-pulse">_</span>
              </div>
              <div className="text-cyber-green/80 space-y-0.5 md:space-y-1">
                <p>{`> initializing neural connection...`}</p>
                <p>{`> status: ONLINE`}</p>
                <p>{`> latency: 0.3ms`}</p>
                <p>{`> welcome to neo-tokyo`}</p>
              </div>
            </div>
          </div>

          {/* Right: Features Grid */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="reveal-item group p-4 md:p-6 glass rounded-lg border border-white/10 
                  hover:border-cyber-cyan/50 transition-all duration-300 active:scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon 
                  className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4 transition-transform group-hover:scale-110"
                  style={{ color: feature.color }}
                />
                <h3 className="font-orbitron text-xs md:text-lg font-bold text-white mb-1 md:mb-2">
                  {feature.title}
                </h3>
                <p className="font-rajdhani text-xs md:text-sm text-white/60">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div 
          ref={statsRef}
          className="grid grid-cols-3 gap-4 md:gap-8 p-4 md:p-8 glass rounded-xl border border-cyber-cyan/20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-orbitron text-2xl md:text-4xl lg:text-5xl font-bold mb-1 md:mb-2">
                <span className="counter text-cyber-cyan" data-target={stat.value}>
                  0
                </span>
                <span className="text-cyber-pink">{stat.suffix}</span>
              </div>
              <div className="font-rajdhani text-xs md:text-sm text-white/60 tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-px h-32 md:h-48 bg-gradient-to-b from-transparent via-cyber-cyan/50 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-px h-32 md:h-48 bg-gradient-to-b from-transparent via-cyber-pink/50 to-transparent" />
    </section>
  );
};

export default AboutSection;
