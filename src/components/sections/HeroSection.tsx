import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useMobileDetect } from '@/hooks/useMobileDetect';

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [titleText, setTitleText] = useState('');
  const { isMobile } = useMobileDetect();
  
  const finalTitle = '新東京';
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

  useEffect(() => {
    // Title decode animation
    let iteration = 0;
    const totalIterations = isMobile ? 12 : 20;
    const intervalTime = isMobile ? 30 : 50;
    
    const decodeInterval = setInterval(() => {
      setTitleText(
        finalTitle
          .split('')
          .map((char, index) => {
            if (index < iteration / 3) {
              return char;
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      
      iteration++;
      
      if (iteration >= totalIterations) {
        setTitleText(finalTitle);
        clearInterval(decodeInterval);
      }
    }, intervalTime);

    // GSAP animations for elements
    const tl = gsap.timeline({ delay: 0.3 });
    
    // Background zoom
    tl.fromTo(
      '.hero-bg',
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: isMobile ? 1.5 : 2, ease: 'power2.out' }
    );

    // Main title billboard
    tl.fromTo(
      '.main-billboard',
      { y: 50, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power2.out' },
      '-=1.2'
    );

    // Side billboards
    tl.fromTo(
      '.side-billboard-left',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.6'
    );

    tl.fromTo(
      '.side-billboard-right',
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.6'
    );

    // Flying cars
    tl.fromTo(
      '.flying-car-1',
      { x: '-100%', opacity: 0 },
      { x: 0, opacity: 1, duration: 1.5, ease: 'power2.out' },
      '-=0.8'
    );

    tl.fromTo(
      '.flying-car-2',
      { x: '100%', opacity: 0 },
      { x: 0, opacity: 1, duration: 1.5, ease: 'power2.out' },
      '-=1.3'
    );

    return () => clearInterval(decodeInterval);
  }, [isMobile]);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="hero-bg absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
      </div>

      {/* Spotlight beams effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left spotlight */}
        <div 
          className="absolute bottom-0 left-[15%] w-1 h-[60%] origin-bottom"
          style={{
            background: 'linear-gradient(to top, rgba(0, 240, 255, 0.4), transparent)',
            transform: 'rotate(-15deg)',
            filter: 'blur(2px)',
          }}
        />
        {/* Center spotlight */}
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[70%] origin-bottom"
          style={{
            background: 'linear-gradient(to top, rgba(0, 240, 255, 0.5), transparent)',
            filter: 'blur(3px)',
          }}
        />
        {/* Right spotlight */}
        <div 
          className="absolute bottom-0 right-[15%] w-1 h-[60%] origin-bottom"
          style={{
            background: 'linear-gradient(to top, rgba(255, 0, 160, 0.4), transparent)',
            transform: 'rotate(15deg)',
            filter: 'blur(2px)',
          }}
        />
      </div>

      {/* Overhead cables/wires */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <line x1="0" y1="20%" x2="100%" y2="35%" stroke="rgba(0,0,0,0.8)" strokeWidth="2" />
          <line x1="0" y1="25%" x2="100%" y2="30%" stroke="rgba(0,0,0,0.6)" strokeWidth="1.5" />
          <line x1="0" y1="15%" x2="100%" y2="20%" stroke="rgba(0,0,0,0.7)" strokeWidth="1" />
          <line x1="10%" y1="0" x2="30%" y2="40%" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
          <line x1="90%" y1="0" x2="70%" y2="40%" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
        </svg>
      </div>

      {/* Flying cars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Car 1 - left side flying */}
        <div 
          className="flying-car-1 absolute bottom-[25%] left-[5%]"
          style={{
            animation: 'fly-car-1 20s linear infinite',
          }}
        >
          <div className="relative">
            {/* Car body */}
            <div 
              className="w-20 h-6 md:w-32 md:h-8 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #1a1a2e, #16213e, #1a1a2e)',
                boxShadow: '0 0 20px rgba(0, 240, 255, 0.5), inset 0 0 10px rgba(0, 240, 255, 0.2)',
              }}
            />
            {/* Rear lights */}
            <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-3 bg-red-500 rounded-full shadow-[0_0_10px_#ff0000]" />
            <div className="absolute -left-1 top-1/4 w-1 h-2 bg-red-400 rounded-full shadow-[0_0_8px_#ff4444]" />
            {/* Headlights */}
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_#00ffff]" />
            {/* Glow trail */}
            <div 
              className="absolute right-full top-1/2 -translate-y-1/2 w-16 md:w-24 h-2"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.3))',
              }}
            />
          </div>
        </div>

        {/* Car 2 - right side flying */}
        <div 
          className="flying-car-2 absolute bottom-[30%] right-[8%]"
          style={{
            animation: 'fly-car-2 25s linear infinite',
          }}
        >
          <div className="relative">
            <div 
              className="w-16 h-5 md:w-24 md:h-7 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #2d1b4e, #1a1a2e, #2d1b4e)',
                boxShadow: '0 0 15px rgba(255, 0, 160, 0.4), inset 0 0 8px rgba(255, 0, 160, 0.2)',
              }}
            />
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-3 bg-red-500 rounded-full shadow-[0_0_10px_#ff0000]" />
            <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-3 bg-pink-400 rounded-full shadow-[0_0_12px_#ff00a0]" />
            <div 
              className="absolute left-full top-1/2 -translate-y-1/2 w-12 md:w-20 h-2"
              style={{
                background: 'linear-gradient(90deg, rgba(255, 0, 160, 0.3), transparent)',
              }}
            />
          </div>
        </div>

        {/* Car 3 - distant background */}
        <div 
          className="absolute top-[35%] left-[40%]"
          style={{
            animation: 'fly-car-3 30s linear infinite',
            transform: 'scale(0.6)',
          }}
        >
          <div 
            className="w-12 h-4 rounded-full"
            style={{
              background: 'rgba(100, 100, 150, 0.3)',
              boxShadow: '0 0 8px rgba(0, 240, 255, 0.3)',
            }}
          />
        </div>
      </div>

      {/* Main Content - Billboards */}
      <div className="relative z-10 w-full h-full">
        
        {/* Left Side Billboard - NEO-TOKYO NEURAL LINK */}
        <div className="side-billboard-left absolute top-[15%] left-[5%] md:left-[8%]">
          <div 
            className="glass p-3 md:p-4 rounded border border-cyber-cyan/30"
            style={{
              boxShadow: '0 0 30px rgba(0, 240, 255, 0.3), inset 0 0 20px rgba(0, 240, 255, 0.1)',
            }}
          >
            {/* Logo */}
            <div className="flex items-center gap-2 mb-2">
              <div 
                className="w-6 h-6 md:w-8 md:h-8 border border-cyber-cyan rotate-45 flex items-center justify-center"
                style={{ boxShadow: '0 0 10px #00F0FF' }}
              >
                <div className="w-2 h-2 md:w-3 md:h-3 bg-cyber-cyan" />
              </div>
              <div>
                <div className="font-orbitron text-xs md:text-sm font-bold text-white tracking-wider">
                  NEO-TOKYO
                </div>
                <div className="font-rajdhani text-[8px] md:text-[10px] text-cyber-cyan tracking-[0.2em]">
                  NEURAL LINK
                </div>
              </div>
            </div>
            {/* Small ad image placeholder */}
            <div 
              className="w-24 h-16 md:w-32 md:h-20 rounded bg-gradient-to-br from-cyber-cyan/20 to-cyber-pink/20 
                flex items-center justify-center border border-white/10"
            >
              <div className="text-center">
                <div className="font-orbitron text-[8px] md:text-[10px] text-cyber-cyan">SYSTEM</div>
                <div className="font-orbitron text-[10px] md:text-xs text-white">ONLINE</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Center Billboard - 新東京 */}
        <div className="main-billboard absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          {/* Holographic frame effect */}
          <div 
            className="relative px-8 py-6 md:px-16 md:py-10"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(255, 0, 160, 0.1) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: `
                0 0 60px rgba(0, 240, 255, 0.3),
                0 0 120px rgba(255, 0, 160, 0.2),
                inset 0 0 40px rgba(0, 240, 255, 0.1)
              `,
            }}
          >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-4 h-4 md:w-6 md:h-6 border-l-2 border-t-2 border-cyber-cyan" />
            <div className="absolute top-0 right-0 w-4 h-4 md:w-6 md:h-6 border-r-2 border-t-2 border-cyber-cyan" />
            <div className="absolute bottom-0 left-0 w-4 h-4 md:w-6 md:h-6 border-l-2 border-b-2 border-cyber-pink" />
            <div className="absolute bottom-0 right-0 w-4 h-4 md:w-6 md:h-6 border-r-2 border-b-2 border-cyber-pink" />

            {/* Main Title */}
            <h1 
              className="font-noto text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-2 md:mb-4 select-none"
              style={{
                color: '#FF00A0',
                textShadow: `
                  0 0 10px #FF00A0,
                  0 0 20px #FF00A0,
                  0 0 40px #FF00A0,
                  0 0 80px #FF00A0,
                  0 0 120px #FF00A0
                `,
                animation: 'neon-flicker 3s infinite',
              }}
            >
              {titleText || finalTitle}
            </h1>

            {/* Subtitle - 未来都市 */}
            <p 
              className="font-noto text-xl sm:text-2xl md:text-4xl font-bold tracking-[0.3em]"
              style={{
                color: '#00F0FF',
                textShadow: `
                  0 0 10px #00F0FF,
                  0 0 20px #00F0FF,
                  0 0 40px #00F0FF
                `,
              }}
            >
              未来都市
            </p>

            {/* Decorative line */}
            <div 
              className="mt-4 md:mt-6 mx-auto w-32 md:w-48 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, transparent, #00F0FF, #FF00A0, transparent)',
              }}
            />
          </div>
        </div>

        {/* Right Side Billboard - KAIJU COLA */}
        <div className="side-billboard-right absolute top-[20%] right-[5%] md:right-[8%]">
          <div 
            className="glass p-3 md:p-4 rounded border border-cyber-pink/30"
            style={{
              boxShadow: '0 0 30px rgba(255, 0, 160, 0.3), inset 0 0 20px rgba(255, 0, 160, 0.1)',
            }}
          >
            <div className="font-orbitron text-sm md:text-lg font-bold text-cyber-pink tracking-wider mb-1">
              KAIJU
            </div>
            <div className="font-orbitron text-lg md:text-2xl font-bold text-white tracking-wider mb-2">
              COLA
            </div>
            {/* Cola can visual */}
            <div 
              className="w-12 h-16 md:w-16 md:h-20 mx-auto rounded-lg relative overflow-hidden"
              style={{
                background: 'linear-gradient(90deg, #8B0000, #DC143C, #8B0000)',
                boxShadow: '0 0 20px rgba(220, 20, 60, 0.5)',
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-orbitron text-[8px] md:text-[10px] text-white/80 -rotate-90">COLA</span>
              </div>
              {/* Can top */}
              <div className="absolute top-0 left-0 right-0 h-2 md:h-3 bg-gradient-to-b from-gray-400 to-gray-600" />
              {/* Can bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-2 md:h-3 bg-gradient-to-t from-gray-400 to-gray-600" />
            </div>
            <div className="mt-2 font-rajdhani text-[10px] md:text-xs text-white/60 text-center">
              REFRESH YOUR REALITY
            </div>
          </div>
        </div>

        {/* Bottom Billboard - Vertical Japanese text */}
        <div className="absolute bottom-[20%] right-[15%] md:right-[20%] hidden md:block">
          <div 
            className="writing-vertical font-noto text-lg tracking-widest"
            style={{
              color: '#00F0FF',
              textShadow: '0 0 10px #00F0FF, 0 0 20px #00F0FF',
              writingMode: 'vertical-rl',
            }}
          >
            未来都市
          </div>
        </div>

        {/* Bottom Billboard - Another vertical text */}
        <div className="absolute bottom-[25%] left-[20%] md:left-[25%] hidden md:block">
          <div 
            className="writing-vertical font-noto text-lg tracking-widest"
            style={{
              color: '#FF00A0',
              textShadow: '0 0 10px #FF00A0, 0 0 20px #FF00A0',
              writingMode: 'vertical-rl',
            }}
          >
            新東京
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-[1px] h-10 md:h-16 bg-gradient-to-b from-cyber-cyan to-transparent" />
          <span className="font-mono text-[10px] md:text-xs text-cyber-cyan/60 tracking-widest">
            SCROLL TO ENTER
          </span>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fly-car-1 {
          0% { transform: translateX(-200%) translateY(0); }
          50% { transform: translateX(50vw) translateY(-10px); }
          100% { transform: translateX(200vw) translateY(0); }
        }
        
        @keyframes fly-car-2 {
          0% { transform: translateX(200%) translateY(0); }
          50% { transform: translateX(-50vw) translateY(-15px); }
          100% { transform: translateX(-200vw) translateY(0); }
        }
        
        @keyframes fly-car-3 {
          0% { transform: translateX(-100%) scale(0.6); }
          100% { transform: translateX(300%) scale(0.6); }
        }
        
        @keyframes neon-flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
            opacity: 1;
          }
          20%, 24%, 55% {
            opacity: 0.9;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
