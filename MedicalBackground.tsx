import React, { useEffect, useRef } from 'react';
import { Activity, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const MedicalBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        width = parent.clientWidth;
        height = parent.clientHeight;
        canvas.width = width;
        canvas.height = height;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    // Particles
    const particles = Array.from({ length: width < 768 ? 10 : 25 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      speedY: Math.random() * -0.15 - 0.05,
      speedX: (Math.random() - 0.5) * 0.1,
      opacity: Math.random() * 0.04 + 0.01,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.0015; // Very slow

      // Draw organic lines
      ctx.lineWidth = 0.5;
      const linesCount = width < 768 ? 4 : 8;
      
      for (let i = 0; i < linesCount; i++) {
        ctx.beginPath();
        const yOffset = (height / linesCount) * i + (height * 0.1);
        
        for (let x = 0; x <= width; x += 20) {
          // Complex sine wave for organic feel
          const y = yOffset 
            + Math.sin(x * 0.0015 + time + i) * 80 
            + Math.cos(x * 0.003 - time * 1.2 + i) * 40;
            
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        // Gradient for line
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, `rgba(26, 46, 74, 0)`);
        gradient.addColorStop(0.5, `rgba(26, 46, 74, 0.05)`);
        gradient.addColorStop(1, `rgba(26, 46, 74, 0)`);
        
        ctx.strokeStyle = gradient;
        ctx.stroke();
      }

      // Draw particles
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.fillStyle = `rgba(26, 46, 74, ${p.opacity})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden bg-fundo-alt">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Watermarks */}
      <motion.div 
        className="absolute top-10 -left-10 opacity-[0.015] text-principal"
        animate={{ rotate: [12, 15, 12], y: [0, -10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      >
        <Activity size={400} strokeWidth={0.5} />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-20 -right-20 opacity-[0.015] text-principal"
        animate={{ rotate: [-12, -15, -12], y: [0, 10, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      >
        <ShieldCheck size={500} strokeWidth={0.5} />
      </motion.div>

      {/* Minimalist Kidney SVG */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.012] text-principal"
        animate={{ scale: [1, 1.02, 1], rotate: [0, 1, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="700" height="700" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.2">
          <path d="M 40 15 C 70 15, 85 35, 85 55 C 85 75, 70 95, 40 95 C 15 95, 15 75, 30 65 C 40 55, 40 45, 30 35 C 15 25, 15 15, 40 15 Z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M 35 45 C 45 45, 50 40, 55 35 M 35 55 C 45 55, 50 60, 55 65 M 35 50 L 60 50" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
        </svg>
      </motion.div>

      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-fundo-alt/90 via-transparent to-fundo-alt/90"></div>
    </div>
  );
};
