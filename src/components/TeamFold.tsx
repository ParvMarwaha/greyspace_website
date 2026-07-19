import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import Reveal from './Reveal';

export default function TeamFold() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effect for the background text
  const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const team = [
    {
      name: 'AISHWARYA RAO',
      role: 'CO-FOUNDER / DESIGN DIRECTOR',
      desc: 'A systems thinker and design strategist with 12+ years of experience building digital experiences for global brands. She leads the convergence of user empathy and business objectives to create meaningful impact.'
    },
    {
      name: 'ARJUN MENON',
      role: 'CO-FOUNDER / CREATIVE DIRECTOR',
      desc: 'An idea architect and brand visionary with a background in visual storytelling and identity systems. He crafts brands that are not just seen, but remembered, driving relevance in culture and commerce.'
    },
    {
      name: 'RAGHAV BANSAL',
      role: 'CO-FOUNDER / STRATEGY DIRECTOR',
      desc: 'A strategic consultant with over 10 years of experience in brand positioning and market innovation. He partners with business leaders to design strategies that unlock growth and build category leadership.'
    }
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Smooth custom cursor following
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 150, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 150, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const getTransformOrigin = () => {
    if (hoveredIndex === 0) return '25% 50%';
    if (hoveredIndex === 1) return '50% 50%';
    if (hoveredIndex === 2) return '75% 50%';
    return '50% 50%';
  };

  return (
    <div 
      ref={containerRef}
      style={{ 
        backgroundColor: '#050505', 
        color: '#fff', 
        width: '100vw', 
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '120px 5vw 100px 5vw',
        overflow: 'hidden'
      }}
    >
      
      {/* Background Outline Text */}
      <motion.div 
        style={{
          position: 'absolute',
          top: '150px', // Adjusted position for better framing
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center', // Centered alignment
          justifyContent: 'center',
          zIndex: 0,
          y: yText,
          pointerEvents: 'none',
          userSelect: 'none'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{
            fontSize: 'clamp(80px, 16vw, 240px)', // Slightly larger for more impact
            fontWeight: 900,
            fontFamily: '"Overused Grotesk", sans-serif',
            margin: 0,
            lineHeight: 0.9,
            letterSpacing: '0.04em',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.2)', // Slightly brighter stroke
            whiteSpace: 'nowrap'
          }}>
            COLLECTIVE
          </h2>
          <h2 style={{
            fontSize: 'clamp(80px, 16vw, 240px)',
            fontWeight: 900,
            fontFamily: '"Overused Grotesk", sans-serif',
            margin: 0,
            lineHeight: 0.9,
            letterSpacing: '0.04em',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.2)',
            whiteSpace: 'nowrap'
            // Removed marginLeft to align them properly
          }}>
            INTELLIGENCE
          </h2>
        </div>
      </motion.div>

      {/* Standard Section Heading Removed */}

      {/* Foreground Interactive Image Container */}
      <div 
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '1200px',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '40px',
        }}
      >
        {/* We use a mask to smoothly fade the bottom of the image into the black background */}
        <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
          
          <motion.img 
            src="/founders_without_bg.png" 
            alt="Founders" 
            animate={{ 
              scale: hoveredIndex !== null ? 1.04 : 1,
              filter: hoveredIndex !== null ? 'contrast(1.15) brightness(1.0)' : 'contrast(1.1) brightness(0.85)'
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              width: '100%', 
              height: 'auto',
              display: 'block',
              transformOrigin: 'center center',
              x: useTransform(smoothX, (v) => (v - window.innerWidth / 2) * -0.03),
              y: useTransform(smoothY, (v) => (v - window.innerHeight / 2) * -0.03)
            }} 
          />

          {/* 3 Precise Invisible Hover Zones over the bodies */}
          {/* Using percentages to roughly match bodies in a landscape portrait */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
            {/* Left Founder (Seated) */}
            <div 
              onMouseEnter={() => setHoveredIndex(0)}
              className="interactable" 
              style={{ position: 'absolute', left: '8%', top: '35%', width: '25%', height: '65%' }} 
            />
            {/* Center Founder (Leaning) */}
            <div 
              onMouseEnter={() => setHoveredIndex(1)}
              className="interactable" 
              style={{ position: 'absolute', left: '37.5%', top: '20%', width: '25%', height: '70%' }} 
            />
            {/* Right Founder (Seated) */}
            <div 
              onMouseEnter={() => setHoveredIndex(2)}
              className="interactable" 
              style={{ position: 'absolute', left: '67%', top: '35%', width: '25%', height: '65%' }} 
            />
          </div>

          {/* Bottom fade gradient */}
          <div style={{
            position: 'absolute',
            bottom: -2,
            left: 0,
            right: 0,
            height: '150px',
            background: 'linear-gradient(to bottom, transparent, #050505)',
            pointerEvents: 'none',
            zIndex: 5
          }} />
        </div>
      </div>



    </div>
  );
}
