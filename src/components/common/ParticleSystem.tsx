import React, { useEffect, useRef } from 'react';
import { PARTICLE_CONFIG } from '@/utils/constants';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  type: 'dna' | 'molecule' | 'leaf' | 'geometric';
  rotation: number;
  rotationSpeed: number;
}

const ParticleSystem: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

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

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = [];
      
      for (let i = 0; i < PARTICLE_CONFIG.count; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * PARTICLE_CONFIG.speed,
          vy: (Math.random() - 0.5) * PARTICLE_CONFIG.speed,
          size: Math.random() * (PARTICLE_CONFIG.size.max - PARTICLE_CONFIG.size.min) + PARTICLE_CONFIG.size.min,
          opacity: Math.random() * (PARTICLE_CONFIG.opacity.max - PARTICLE_CONFIG.opacity.min) + PARTICLE_CONFIG.opacity.min,
          type: PARTICLE_CONFIG.types[Math.floor(Math.random() * PARTICLE_CONFIG.types.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02
        });
      }
    };

    initParticles();

    // Particle colors based on type
    const getParticleColor = (type: Particle['type'], opacity: number): string => {
      switch (type) {
        case 'dna':
          return `rgba(255, 215, 0, ${opacity})`; // Gold
        case 'molecule':
          return `rgba(99, 102, 241, ${opacity})`; // Purple
        case 'leaf':
          return `rgba(16, 185, 129, ${opacity})`; // Emerald
        case 'geometric':
          return `rgba(6, 182, 212, ${opacity})`; // Cyan
        default:
          return `rgba(255, 255, 255, ${opacity})`;
      }
    };

    // Draw particle based on type
    const drawParticle = (particle: Particle) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      const color = getParticleColor(particle.type, particle.opacity);
      
      switch (particle.type) {
        case 'dna':
          // DNA helix representation
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2;
            const x = Math.cos(angle) * particle.size;
            const y = (i / 10) * particle.size * 2 - particle.size;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          break;
          
        case 'molecule':
          // Molecule structure
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
          ctx.fill();
          
          // Orbital rings
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(0, 0, particle.size * 1.5, 0, Math.PI * 2);
          ctx.stroke();
          break;
          
        case 'leaf':
          // Leaf shape
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.ellipse(0, 0, particle.size, particle.size * 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // Leaf vein
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(0, -particle.size * 1.5);
          ctx.lineTo(0, particle.size * 1.5);
          ctx.stroke();
          break;
          
        case 'geometric':
          // Geometric shape (hexagon)
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            const x = Math.cos(angle) * particle.size;
            const y = Math.sin(angle) * particle.size;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();
          break;
      }
      
      ctx.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.rotationSpeed;
        
        // Wrap around screen
        if (particle.x < -50) particle.x = canvas.width + 50;
        if (particle.x > canvas.width + 50) particle.x = -50;
        if (particle.y < -50) particle.y = canvas.height + 50;
        if (particle.y > canvas.height + 50) particle.y = -50;
        
        // Draw particle
        drawParticle(particle);
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ 
        background: 'transparent',
        mixBlendMode: 'screen'
      }}
    />
  );
};

export default ParticleSystem;
