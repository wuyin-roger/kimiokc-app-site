import { useEffect, useRef } from 'react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isMobile } = useMobileDetect();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters - mix of letters, numbers, and symbols
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>[]{}=+-*/%$#@!&|^~';
    const charArray = chars.split('');

    // Column settings - reduce on mobile
    const fontSize = isMobile ? 10 : 14;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Drops array - each column has a drop
    const drops: number[] = [];
    const speeds: number[] = [];
    const colors: string[] = [];
    
    // Reduce density on mobile
    const densityFactor = isMobile ? 0.5 : 1;
    const actualColumns = Math.floor(columns * densityFactor);
    
    for (let i = 0; i < actualColumns; i++) {
      drops[i] = Math.random() * -100;
      speeds[i] = 0.5 + Math.random() * 1.5;
      colors[i] = Math.random() > 0.7 ? '#FF00A0' : '#00F0FF';
    }

    let animationId: number;
    let frameCount = 0;
    // Skip more frames on mobile for performance
    const frameSkip = isMobile ? 3 : 2;

    const draw = () => {
      frameCount++;
      
      if (frameCount % frameSkip !== 0) {
        animationId = requestAnimationFrame(draw);
        return;
      }

      ctx.fillStyle = 'rgba(5, 5, 8, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px 'JetBrains Mono'`;

      for (let i = 0; i < drops.length; i++) {
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        
        ctx.fillStyle = colors[i];
        ctx.globalAlpha = 0.3 + Math.random() * 0.4;
        ctx.fillText(char, i * (canvas.width / actualColumns), drops[i] * fontSize);
        ctx.globalAlpha = 1;

        drops[i] += speeds[i];

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
          colors[i] = Math.random() > 0.7 ? '#FF00A0' : '#00F0FF';
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: isMobile ? 0.25 : 0.4 }}
    />
  );
};

export default MatrixRain;
