import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ox: number; // Rest X
  oy: number; // Rest Y
  size: number;
  color: string;
}

export const InteractiveCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const cellSpacing = window.innerWidth < 768 ? 220 : 180; // Optimized spacing to reduce total particle count for solid 60 FPS
    const connectionRadius = 180; // Adjusted connection radius for sparse grid
    const repulsionRadius = 150; // Cursor interaction distance
    const repulsionStrength = 1.5; // Acceleration push away from cursor
    const springStrength = 0.03; // Hooke's constant (elasticity)
    const damping = 0.91; // Friction coefficient

    const initParticles = () => {
      particles = [];
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      // Create a grid of particles with slight random offsets
      const cols = Math.ceil(width / cellSpacing) + 2;
      const rows = Math.ceil(height / cellSpacing) + 2;

      for (let c = -1; c < cols; c++) {
        for (let r = -1; r < rows; r++) {
          // Calculate grid base position
          const baseX = c * cellSpacing + cellSpacing / 2;
          const baseY = r * cellSpacing + cellSpacing / 2;

          // Add a jitter/offset to make the grid look natural and not too stiff
          const jitterX = (Math.random() - 0.5) * 25;
          const jitterY = (Math.random() - 0.5) * 25;

          const ox = baseX + jitterX;
          const oy = baseY + jitterY;

          // Randomize sizes to add depth
          const size = Math.random() * 1.5 + 1.2;

          particles.push({
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            ox,
            oy,
            size,
            color: 'rgba(255, 255, 255, 0.8)',
          });
        }
      }
    };

    // Initialize particles on mount
    initParticles();

    // Handle mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    // Touch support for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
        mouseRef.current.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);

    // Resize window support
    const handleResize = () => {
      initParticles();
    };
    window.addEventListener('resize', handleResize);

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      const len = particles.length;

      // 1. Physics update
      for (let i = 0; i < len; i++) {
        const p = particles[i];

        let forceX = 0;
        let forceY = 0;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < repulsionRadius && dist > 0.1) {
            // Normalized push direction
            const dirX = dx / dist;
            const dirY = dy / dist;

            // Proximity coefficient (1 at cursor, 0 at outer radius)
            const proximity = 1 - dist / repulsionRadius;

            // Quadratic scaling for smooth physical response
            const strength = proximity * proximity * repulsionStrength;

            forceX = dirX * strength;
            forceY = dirY * strength;
          }
        }

        // Spring restoration force
        const springX = (p.ox - p.x) * springStrength;
        const springY = (p.oy - p.y) * springStrength;

        // Apply forces to velocity with damping
        p.vx = (p.vx + springX + forceX) * damping;
        p.vy = (p.vy + springY + forceY) * damping;

        // Update position
        p.x += p.vx;
        p.y += p.vy;
      }

      // 2. Draw connections (lines) in a single path for high performance
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.beginPath();
      const radSq = connectionRadius * connectionRadius;
      for (let i = 0; i < len; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < len; j++) {
          const p2 = particles[j];

          const dx = p1.x - p2.x;
          // Bounding box optimization for X axis to skip expensive calculations early
          if (Math.abs(dx) > connectionRadius) continue;

          const dy = p1.y - p2.y;
          // Bounding box optimization for Y axis
          if (Math.abs(dy) > connectionRadius) continue;

          // Pre-calculate squared distance for quick rejection
          const distSq = dx * dx + dy * dy;

          if (distSq < radSq) {
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
          }
        }
      }
      ctx.stroke();

      // 3. Draw particles in a single path for high performance
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      for (let i = 0; i < len; i++) {
        const p = particles[i];
        // Move to start point of the circle to avoid drawing connecting lines between circles
        ctx.moveTo(p.x + p.size, p.y);
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      }
      ctx.fill();

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Clean up listeners on unmount
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none', // Allow clicking through canvas to UI
        zIndex: -1,
        background: 'radial-gradient(circle at 50% 50%, #0d0e15 0%, #030408 100%)',
      }}
    />
  );
};
