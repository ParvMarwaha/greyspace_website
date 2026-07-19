import React, { useEffect, useRef } from 'react';
import Reveal from './Reveal';

export default function AIFold() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      // Adjust density based on screen size
      const numParticles = Math.floor((canvas.width * canvas.height) / 12000);
      
      for (let i = 0; i < numParticles; i++) {
        // Bias particle generation towards the left side to match the design
        const x = Math.random() < 0.7 
          ? Math.random() * (canvas.width * 0.6) 
          : Math.random() * canvas.width;
          
        particles.push({
          x: x,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 0.5,
          isMagenta: Math.random() < 0.2 // 20% magenta dots
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        if (p.isMagenta) {
          ctx.fillStyle = '#FF00EE';
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#FF00EE';
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.shadowBlur = 0;
        }
        ctx.fill();

        // Draw connections
        ctx.shadowBlur = 0; // Turn off shadow for lines for performance
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 180;
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const opacity = 1 - (dist / maxDist);
            const isConnectionMagenta = p.isMagenta || p2.isMagenta;
            
            ctx.strokeStyle = isConnectionMagenta 
              ? `rgba(255, 0, 238, ${opacity * 0.4})` 
              : `rgba(255, 255, 255, ${opacity * 0.15})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      width: '100vw',
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      zIndex: 10
    }}>
      {/* Subtle magenta radial glow behind the network */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '20%',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(255,0,238,0.08) 0%, rgba(255,0,238,0) 70%)',
        transform: 'translate(-50%, -50%)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>

      {/* Canvas Background */}
      <canvas 
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />
      
      {/* Dark gradient overlay to fade out the network on the right for text legibility */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to right, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 75%, rgba(0,0,0,1) 100%)',
        zIndex: 2,
        pointerEvents: 'none'
      }}></div>

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 3,
        width: '100%',
        padding: '120px 5vw',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '80px',
        justifyContent: 'space-between',
        alignItems: 'flex-start' // Changed from center to align top
      }}>
        
        {/* Left Column: Heading */}
        <Reveal style={{ flex: '1', minWidth: '400px', maxWidth: '800px' }}>
          <span style={{ 
            color: '#FF00EE', 
            fontSize: '22px', 
            letterSpacing: '0.05em', 
            display: 'block', 
            marginBottom: '24px',
            fontWeight: 500,
            textTransform: 'uppercase'
          }}>
            AI Driven Methodology
          </span>
          <h2 style={{
            fontFamily: 'var(--heading)',
            fontSize: '75px',
            fontWeight: 300,
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: '-0.04em',
            color: '#fff',
            whiteSpace: 'nowrap'
          }}>
            Pioneering the <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Future</span><br />
            with <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Artificial Intelligence.</span>
          </h2>
        </Reveal>

        {/* Right Column: Text */}
        <Reveal delay={0.2} style={{ flex: '1', minWidth: '400px', maxWidth: '650px', display: 'flex', flexDirection: 'column', gap: '32px', paddingTop: '100px' }}>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '18px', lineHeight: 1.6, fontWeight: 300, letterSpacing: '-0.01em' }}>
            At GreySpace Studios, we harness the power of artificial intelligence to craft solutions that are not only visually stunning but also intelligent and adaptive. Our AI-driven approach ensures every logo, campaign, and design element is infused with innovation, precision, and a deep understanding of your audience.
          </p>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '18px', lineHeight: 1.6, fontWeight: 300, letterSpacing: '-0.01em' }}>
            We blend cutting-edge AI technology with human creativity to build brands that captivate, engage, and deliver measurable results. From predictive analytics to personalized user experiences, we transform your ideas into smart, impactful solutions—always with your vision and goals at the core.
          </p>
        </Reveal>

      </div>
    </div>
  );
}
