import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  price: string;
  color: string;
  glowColor: string;
}

const ProductsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const { isMobile } = useMobileDetect();

  const products: Product[] = [
    {
      id: 1,
      name: 'NEURAL INTERFACE V2',
      nameEn: 'NEURAL INTERFACE V2',
      description: 'Direct brain connection for seamless mind-digital world fusion',
      price: '¥88,888',
      color: '#00F0FF',
      glowColor: 'rgba(0, 240, 255, 0.3)'
    },
    {
      id: 2,
      name: 'OPTICAL EYE X1',
      nameEn: 'OPTICAL EYE X1',
      description: 'AR vision, night vision, 360° perception capability',
      price: '¥66,666',
      color: '#FF00A0',
      glowColor: 'rgba(255, 0, 160, 0.3)'
    },
    {
      id: 3,
      name: 'CYBER ARM MK3',
      nameEn: 'CYBER ARM MK3',
      description: 'Perfect combination of power and precision, multi-module support',
      price: '¥128,000',
      color: '#00FF41',
      glowColor: 'rgba(0, 255, 65, 0.3)'
    },
    {
      id: 4,
      name: 'HOLO PROJECTOR',
      nameEn: 'HOLO PROJECTOR',
      description: '3D image generation, create your private virtual space',
      price: '¥45,000',
      color: '#8B00FF',
      glowColor: 'rgba(139, 0, 255, 0.3)'
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    
    if (!section || !track) return;

    const triggers: ScrollTrigger[] = [];

    const headerTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          section.querySelectorAll('.header-reveal'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
        );
      },
      once: true
    });
    triggers.push(headerTrigger);

    const productsTrigger = ScrollTrigger.create({
      trigger: track,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          track.querySelectorAll('.product-card'),
          { y: 60, opacity: 0 },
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
    triggers.push(productsTrigger);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, [isMobile]);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen py-16 md:py-24 px-4 md:px-8 overflow-hidden"
    >
      {/* Background effects */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(0, 240, 255, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, rgba(255, 0, 160, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 md:mb-16 text-center">
          <div className="header-reveal flex items-center justify-center gap-3 md:gap-4 mb-4">
            <div className="w-8 md:w-12 h-[2px] bg-cyber-pink" />
            <span className="font-mono text-cyber-pink text-xs md:text-sm tracking-widest">
              MARKETPLACE
            </span>
            <div className="w-8 md:w-12 h-[2px] bg-cyber-pink" />
          </div>
          
          <h2 className="header-reveal font-orbitron text-2xl sm:text-3xl md:text-6xl font-bold mb-3 md:mb-4">
            <span className="neon-text-pink">NEON</span>
            <span className="text-white"> MARKET</span>
          </h2>
          
          <p className="header-reveal font-rajdhani text-sm md:text-lg text-white/60">
            Future Tech Gear · Upgrade Your Body
          </p>
        </div>

        {/* Products Grid */}
        <div 
          ref={trackRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card group relative"
              onMouseEnter={() => !isMobile && setHoveredProduct(product.id)}
              onMouseLeave={() => !isMobile && setHoveredProduct(null)}
              onTouchStart={() => isMobile && setHoveredProduct(product.id)}
            >
              <div 
                className="relative h-full p-4 md:p-6 glass rounded-xl border border-white/10 
                  transition-all duration-300"
                style={{
                  transform: hoveredProduct === product.id && !isMobile
                    ? 'translateY(-5px)' 
                    : 'translateY(0)',
                  boxShadow: hoveredProduct === product.id 
                    ? `0 10px 30px ${product.glowColor}` 
                    : 'none',
                  borderColor: hoveredProduct === product.id ? product.color : 'rgba(255,255,255,0.1)'
                }}
              >
                {/* Product Number */}
                <div 
                  className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-8 h-8 md:w-10 md:h-10 rounded-full 
                    flex items-center justify-center font-orbitron font-bold text-xs md:text-sm"
                  style={{ 
                    background: product.color,
                    color: '#000',
                    boxShadow: `0 0 15px ${product.color}`
                  }}
                >
                  0{product.id}
                </div>

                {/* Product Image Placeholder */}
                <div 
                  className="aspect-square mb-4 md:mb-6 rounded-lg flex items-center justify-center"
                  style={{ 
                    background: `linear-gradient(135deg, ${product.glowColor} 0%, transparent 100%)`,
                    border: `1px solid ${product.color}40`
                  }}
                >
                  <div 
                    className="w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center"
                    style={{ 
                      background: `radial-gradient(circle, ${product.color}40 0%, transparent 70%)`,
                      boxShadow: `0 0 30px ${product.color}60`
                    }}
                  >
                    <div 
                      className="w-10 h-10 md:w-16 md:h-16 rounded-full"
                      style={{ 
                        background: product.color,
                        boxShadow: `0 0 20px ${product.color}`
                      }}
                    />
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-2 md:space-y-3">
                  <div>
                    <h3 
                      className="font-orbitron text-sm md:text-lg font-bold mb-0.5 md:mb-1"
                      style={{ color: product.color }}
                    >
                      {product.nameEn}
                    </h3>
                    <p className="font-rajdhani text-xs md:text-sm text-white/80 tracking-wider">
                      {product.name}
                    </p>
                  </div>
                  
                  <p className="font-rajdhani text-xs md:text-sm text-white/60 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-white/10">
                    <span 
                      className="font-orbitron text-lg md:text-xl font-bold"
                      style={{ color: product.color }}
                    >
                      {product.price}
                    </span>
                    
                    <div className="flex gap-2">
                      <button 
                        className="p-1.5 md:p-2 rounded-lg transition-all duration-300 active:scale-95"
                        style={{ 
                          background: `${product.color}20`,
                          border: `1px solid ${product.color}40`
                        }}
                      >
                        <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4" style={{ color: product.color }} />
                      </button>
                      <button 
                        className="p-1.5 md:p-2 rounded-lg transition-all duration-300 active:scale-95"
                        style={{ 
                          background: `${product.color}20`,
                          border: `1px solid ${product.color}40`
                        }}
                      >
                        <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" style={{ color: product.color }} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 md:mt-16 text-center">
          <button className="group relative px-6 py-3 md:px-8 md:py-4 font-orbitron text-sm md:text-base font-bold tracking-wider
            transition-all duration-300 active:scale-95">
            <span className="absolute inset-0 bg-gradient-to-r from-cyber-cyan to-cyber-pink 
              opacity-20 rounded-lg" />
            <span className="absolute inset-0 border border-cyber-cyan/50 rounded-lg 
              group-hover:border-cyber-cyan transition-colors" />
            <span className="relative text-cyber-cyan group-hover:text-white transition-colors">
              VIEW ALL PRODUCTS
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
