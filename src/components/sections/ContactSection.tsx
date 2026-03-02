import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, MapPin, Mail, Phone } from 'lucide-react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { isMobile } = useMobileDetect();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    const revealTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          section.querySelectorAll('.reveal-item'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }
        );
      },
      once: true
    });
    triggers.push(revealTrigger);

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    { icon: MapPin, label: 'ADDRESS', value: 'Neo-Tokyo, District 13, Neon Ave 88' },
    { icon: Mail, label: 'EMAIL', value: 'connect@neo-tokyo.neural' },
    { icon: Phone, label: 'PHONE', value: '+81 3-8888-2088' }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen py-16 md:py-24 px-4 md:px-8"
    >
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at 50% 100%, rgba(0, 240, 255, 0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 0% 0%, rgba(255, 0, 160, 0.1) 0%, transparent 40%)
          `,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 md:mb-16 text-center">
          <div className="reveal-item flex items-center justify-center gap-3 md:gap-4 mb-3 md:mb-4">
            <div className="w-8 md:w-12 h-[2px] bg-cyber-green" />
            <span className="font-mono text-cyber-green text-xs md:text-sm tracking-widest">
              CONNECTION
            </span>
            <div className="w-8 md:w-12 h-[2px] bg-cyber-green" />
          </div>
          
          <h2 className="reveal-item font-orbitron text-2xl sm:text-3xl md:text-6xl font-bold mb-2 md:mb-4">
            <span className="text-white">MAKE </span>
            <span className="terminal-text">CONNECTION</span>
          </h2>
          
          <p className="reveal-item font-rajdhani text-sm md:text-lg text-white/60">
            Join the neural network, become part of the future
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form - Terminal Style */}
          <div className="reveal-item order-2 md:order-1">
            <div className="relative p-0.5 md:p-1 rounded-lg overflow-hidden">
              {/* Animated border */}
              <div 
                className="absolute inset-0 rounded-lg"
                style={{
                  background: 'linear-gradient(90deg, #00F0FF, #FF00A0, #00FF41, #00F0FF)',
                  backgroundSize: '300% 100%',
                  animation: 'gradient-shift 3s linear infinite',
                }}
              />
              
              <form 
                ref={formRef}
                onSubmit={handleSubmit}
                className="relative bg-cyber-dark p-4 md:p-8 rounded-lg"
              >
                {/* Terminal Header */}
                <div className="flex items-center gap-2 mb-4 md:mb-6 pb-3 md:pb-4 border-b border-white/10">
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500" />
                  <span className="ml-3 md:ml-4 font-mono text-[10px] md:text-xs text-white/40">
                    neural_link_terminal.exe
                  </span>
                </div>

                {/* Form Fields */}
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <label className="flex items-center gap-2 font-mono text-xs md:text-sm text-cyber-green mb-1.5 md:mb-2">
                      <span>$</span>
                      <span>name</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-cyber-green/30 rounded px-3 py-2.5 md:px-4 md:py-3
                        font-mono text-sm md:text-base text-white placeholder-white/30
                        focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)]
                        transition-all"
                      placeholder="Enter your name..."
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 font-mono text-xs md:text-sm text-cyber-green mb-1.5 md:mb-2">
                      <span>$</span>
                      <span>email</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-cyber-green/30 rounded px-3 py-2.5 md:px-4 md:py-3
                        font-mono text-sm md:text-base text-white placeholder-white/30
                        focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)]
                        transition-all"
                      placeholder="Enter your email..."
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 font-mono text-xs md:text-sm text-cyber-green mb-1.5 md:mb-2">
                      <span>$</span>
                      <span>message</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={isMobile ? 3 : 4}
                      className="w-full bg-black/50 border border-cyber-green/30 rounded px-3 py-2.5 md:px-4 md:py-3
                        font-mono text-sm md:text-base text-white placeholder-white/30 resize-none
                        focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)]
                        transition-all"
                      placeholder="Enter your message..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className="w-full group relative py-3 md:py-4 font-mono font-bold tracking-wider text-sm md:text-base
                      transition-all duration-300 disabled:cursor-not-allowed active:scale-95"
                  >
                    <span className="absolute inset-0 bg-cyber-green/20 rounded 
                      group-hover:bg-cyber-green/30 transition-colors" />
                    <span className="absolute inset-0 border border-cyber-green/50 rounded 
                      group-hover:border-cyber-green transition-colors" />
                    <span className="relative flex items-center justify-center gap-2 text-cyber-green">
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-cyber-green border-t-transparent 
                            rounded-full animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : isSubmitted ? (
                        <>
                          <span>SIGNAL SENT</span>
                          <span className="animate-pulse">✓</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 md:w-4 md:h-4" />
                          <span>SEND SIGNAL</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="reveal-item space-y-6 md:space-y-8 order-1 md:order-2">
            <div>
              <h3 className="font-orbitron text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                CONTACT INFO
              </h3>
              <p className="font-rajdhani text-sm md:text-base text-white/60 leading-relaxed">
                Our neural network is online 24/7, ready to connect with you anytime.
                Whether you need technical consultation or want to purchase products,
                we are dedicated to serving you.
              </p>
            </div>

            <div className="space-y-3 md:space-y-4">
              {contactInfo.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 md:gap-4 p-3 md:p-4 glass rounded-lg border border-white/10
                    hover:border-cyber-cyan/30 transition-colors"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center
                    border border-cyber-cyan/30 flex-shrink-0">
                    <item.icon className="w-4 h-4 md:w-5 md:h-5 text-cyber-cyan" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] md:text-xs text-cyber-cyan/60 mb-0.5 md:mb-1">
                      {item.label}
                    </div>
                    <div className="font-rajdhani text-sm md:text-base text-white break-words">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Status indicator */}
            <div className="p-3 md:p-4 glass rounded-lg border border-cyber-green/30">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="relative">
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-cyber-green rounded-full" />
                  <div className="absolute inset-0 w-2.5 h-2.5 md:w-3 md:h-3 bg-cyber-green rounded-full 
                    animate-ping opacity-50" />
                </div>
                <div>
                  <div className="font-mono text-xs md:text-sm text-cyber-green">
                    SYSTEM ONLINE
                  </div>
                  <div className="font-rajdhani text-[10px] md:text-xs text-white/40">
                    Waiting for connection... latency: 0.3ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
