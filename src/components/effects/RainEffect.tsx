import { useEffect, useRef } from 'react';
import { useMobileDetect } from '@/hooks/useMobileDetect';

const RainEffect = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isMobile } = useMobileDetect();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;

    const resizeCanvas = () => {
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Raindrop {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;

      constructor() {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * -canvasHeight;
        this.length = 10 + Math.random() * 20;
        this.speed = 10 + Math.random() * 10;
        this.opacity = 0.1 + Math.random() * 0.3;
        this.angle = 0;
      }

      update() {
        this.y += this.speed;
        this.x += Math.sin(this.angle) * 0.5;

        if (this.y > canvasHeight) {
          this.y = -this.length;
          this.x = Math.random() * canvasWidth;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        const gradient = context.createLinearGradient(
          this.x, 
          this.y, 
          this.x + Math.sin(this.angle) * this.length, 
          this.y + this.length
        );
        gradient.addColorStop(0, `rgba(200, 230, 255, 0)`);
        gradient.addColorStop(0.5, `rgba(200, 230, 255, ${this.opacity})`);
        gradient.addColorStop(1, `rgba(200, 230, 255, 0)`);

        context.strokeStyle = gradient;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(this.x, this.y);
        context.lineTo(
          this.x + Math.sin(this.angle) * this.length,
          this.y + this.length
        );
        context.stroke();
      }
    }

    const raindrops: Raindrop[] = [];
    // Reduce drop count on mobile for better performance
    const baseDropCount = isMobile ? 50 : 150;
    const dropCount = Math.min(baseDropCount, Math.floor(canvasWidth / 10));
    
    for (let i = 0; i < dropCount; i++) {
      raindrops.push(new Raindrop());
    }

    let animationId: number;
    let frameCount = 0;
    const frameSkip = isMobile ? 3 : 2;

    const animate = () => {
      frameCount++;
      
      if (frameCount % frameSkip !== 0) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      raindrops.forEach(drop => {
        drop.update();
        drop.draw(ctx);
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20"
      style={{ opacity: isMobile ? 0.4 : 0.6 }}
    />
  );
};

export default RainEffect;
