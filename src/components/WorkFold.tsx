import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal';

// The new ProjectCard component with hover micro-interactions
function ProjectCard({ imageSrc, category, title }: { imageSrc: string, category: string, title: string }) {
  return (
    <motion.div 
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="interactable"
      style={{ 
        position: 'relative', 
        width: '100%', 
        height: '100%', 
        borderRadius: '8px', 
        overflow: 'hidden',
        backgroundColor: '#111'
      }}
    >
      {/* Background Image scaling on hover */}
      <motion.img 
        src={imageSrc} 
        alt={title}
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.05 }
        }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
      />

      {/* Description Rectangle Lifting & Glowing on hover */}
      <motion.div 
        variants={{
          rest: { y: 0, backgroundColor: 'rgba(0, 0, 0, 0.6)', borderColor: 'rgba(255, 255, 255, 0.1)' },
          hover: { y: -8, backgroundColor: 'rgba(0, 0, 0, 0.85)', borderColor: 'rgba(255, 255, 255, 0.3)' }
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          right: '16px',
          backdropFilter: 'blur(10px)',
          padding: '16px 20px',
          borderRadius: '6px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}
      >
        <span style={{ fontSize: '10px', color: '#FF00EE', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>{category}</span>
        <span style={{ fontSize: '18px', fontWeight: 400, color: '#FFF' }}>{title}</span>
      </motion.div>
    </motion.div>
  );
}

export default function WorkFold() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Phase 2 (0.3 to 1.0): Vertical scroll of the gallery
  // 0 to 0.4: Gallery stays at 0vh (waits for text to lock in, plus a tiny magnetic rest)
  // 0.4 to 0.9: Gallery transitions
  // 0.9 to 1.0: Gallery magnetic rest at the end
  const galleryY = useTransform(scrollYProgress, [0, 0.4, 0.9, 1], ['0vh', '0vh', '-82.5vh', '-82.5vh']);

  return (
    <div ref={containerRef} style={{ position: 'relative', height: '200vh', backgroundColor: '#050505', width: '100vw', zIndex: 10 }}>
      
      {/* 100vh Sticky Container */}
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        padding: '0 5vw',
        alignItems: 'flex-start'
      }}>
        
        {/* Left Column: Text & Button */}
        <motion.div
          style={{
            flex: '1',
            minWidth: '300px',
            maxWidth: '450px',
            paddingRight: '40px',
            paddingTop: '10vh', // Starts exactly adjacent to the gallery window top
            color: '#fff',
            height: '90vh'
          }}
        >
          <Reveal style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div>
              <h3 className="eyebrow" style={{ color: '#FF00EE', opacity: 1, letterSpacing: '0.05em', marginBottom: '16px' }}>PROJECTS</h3>
              <h2 style={{ fontSize: '50px', fontWeight: 300, margin: '0 0 40px 0', letterSpacing: '-0.04em', lineHeight: 1.2, fontFamily: 'var(--heading)' }}>
                Work that did the job<br/>
                it was supposed to do.
              </h2>
              
              <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.8, margin: '0 0 24px 0', maxWidth: '400px', fontWeight: 300 }}>
                Six engagements where the brand changed how the business was perceived, positioned, or chosen. Six engagements where the brand changed how the business was perceived.
              </p>
              <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.8, margin: 0, maxWidth: '400px', fontWeight: 300 }}>
                Six engagements where the brand changed how the business was perceived, positioned, or chosen.Six engagements where the brand changed how the business was perceived, positioned, or chosen.Six
              </p>
            </div>

            <div style={{ marginTop: 'auto' }}>
              <button className="liquid-btn liquid-btn-transparent interactable" style={{ borderRadius: '8px', padding: '16px 32px' }}>
                <span>VIEW ALL PROJECTS →</span>
              </button>
            </div>
          </Reveal>
        </motion.div>

        {/* Right Column: Masked Vertical Scrolling Gallery Window */}
        <div style={{
          flex: '1.2',
          height: '80vh', 
          marginTop: '10vh', 
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Scrolling track */}
          <motion.div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '2.5vh', // Strict vh gap
              y: galleryY
            }}
          >
            {/* Screen 1: Layout 1 (Tall Left, Stacked Right) */}
            <div style={{ display: 'flex', gap: '2.5vh', width: '100%', height: '80vh', flexShrink: 0 }}>
              <div style={{ flex: 1, minWidth: 0, minHeight: 0 }}>
                <ProjectCard 
                  imageSrc="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/68a6c617cbe1011e4b8c7d49_Frame%202001.webp" 
                  category="Brand Strategy" 
                  title="Ultraconfidentiel" 
                />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2.5vh', minWidth: 0, minHeight: 0 }}>
                <div style={{ flex: 1, minHeight: 0 }}>
                  <ProjectCard 
                    imageSrc="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a17e967a36a496031c4af32_assembly-img%20(1).webp" 
                    category="D2C Travel" 
                    title="Assembly Luggage" 
                  />
                </div>
                <div style={{ flex: 1, minHeight: 0 }}>
                  <ProjectCard 
                    imageSrc="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/690dbfdead6bd8d34d7523a5_Group%2040166.avif" 
                    category="Digital Experience" 
                    title="Lovetc" 
                  />
                </div>
              </div>
            </div>

            {/* Screen 2: Layout 2 (Stacked Left, Tall Right) */}
            <div style={{ display: 'flex', gap: '2.5vh', width: '100%', height: '80vh', flexShrink: 0 }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2.5vh', minWidth: 0, minHeight: 0 }}>
                <div style={{ flex: 1, minHeight: 0 }}>
                  <ProjectCard 
                    imageSrc="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0d9b85a70d2d8c5a06f63b_image%20185.webp" 
                    category="Premium Menswear" 
                    title="Monture" 
                  />
                </div>
                <div style={{ flex: 1, minHeight: 0 }}>
                  <ProjectCard 
                    imageSrc="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a17ea77390d07357c245a68_6911bb1c47d182f6de45b4ad_rows%20of%20cans%201.webp" 
                    category="Hospitality" 
                    title="The Big Bridge" 
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0, minHeight: 0 }}>
                <ProjectCard 
                  imageSrc="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/684bba09c3b17c0c0c6640fe_image%2058.webp" 
                  category="Packaging Design" 
                  title="Brand Identity Systems" 
                />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
