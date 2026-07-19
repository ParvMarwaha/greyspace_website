import React from 'react';
import { motion } from 'framer-motion';

interface OverlayStoryProps {
  progress: number;
}

const getStyles = (progress: number, peak: number, start: number, end: number) => {
  let opacity = 0;
  let y = 20;

  if (progress >= start && progress <= peak) {
    // Fading in
    opacity = (progress - start) / (peak - start);
    y = 20 * (1 - opacity);
  } else if (progress > peak && progress <= end) {
    // Fading out
    opacity = 1 - ((progress - peak) / (end - peak));
    y = -20 * (1 - opacity);
  }

  // Ensure it stays at full opacity if it's the very start or very end ranges
  if (peak === 0 && progress <= 0) { opacity = 1; y = 0; }
  if (peak === 1 && progress >= 1) { opacity = 1; y = 0; }

  return {
    opacity,
    transform: `translateY(${y}px)`,
    pointerEvents: opacity > 0.1 ? 'auto' : 'none' as const,
  };
};

export default function OverlayStory({ progress }: OverlayStoryProps) {
  // Define the phases: peak, start of fade in, end of fade out
  const beat1 = getStyles(progress, 0, -0.1, 0.15); // 0%
  const beat2 = getStyles(progress, 0.25, 0.15, 0.35); // 25%
  const beat3 = getStyles(progress, 0.60, 0.50, 0.70); // 60%
  const beat4 = getStyles(progress, 0.95, 0.85, 1.05); // 90%

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 20,
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      color: '#ffffff',
      fontFamily: '"Overused Grotesk", sans-serif',
      textRendering: 'optimizeLegibility',
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.05em',
    }}>
      
      {/* 0% Centered */}
      <motion.div style={{
        ...beat1,
        position: 'absolute',
        width: '100%',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '5vh'
      }}>
        <h1 style={{ 
          fontSize: '64px', // Exact height from SVG
          fontWeight: 300, 
          margin: '0 0 48px 0', 
          letterSpacing: '-0.04em', 
          lineHeight: 1.15,
          display: 'flex',
          flexDirection: 'column',
          fontFamily: '"Overused Grotesk", sans-serif'
        }}>
          <span style={{ transform: 'translateX(-12%)' }}>We <span style={{ fontStyle: 'italic', color: '#FF00EE', fontWeight: 400 }}>build</span> brands</span>
          <span style={{ transform: 'translateX(12%)' }}>designed to drive</span>
          <span style={{ transform: 'translateX(-5%)' }}><span style={{ fontStyle: 'italic', color: '#FF00EE', fontWeight: 400 }}>business</span> growth</span>
        </h1>
        <p style={{ 
          fontSize: '16px',
          opacity: 0.85, 
          margin: 0, 
          lineHeight: 1.6,
          maxWidth: '460px',
          textAlign: 'left',
          transform: 'translateX(18%)',
          letterSpacing: '-0.05em',
          fontFamily: '"Overused Grotesk", sans-serif'
        }}>
          We work with founders, CMOs, and <span style={{ color: '#FF00EE', fontWeight: 500 }}>corporate leaders</span><br/>
          to build brands that hold up under real business<br/>
          decisions. Strategy-led, design-expressed, and built to<br/>
          scale coherently across every touchpoint.
        </p>
      </motion.div>

      {/* 25% Left */}
      <motion.div style={{
        ...beat2,
        position: 'absolute',
        left: '10%',
        maxWidth: '400px',
      }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 500, margin: '0 0 1rem 0', letterSpacing: '-0.02em' }}>Built for Precision.</h2>
        <p style={{ fontSize: '1.25rem', opacity: 0.7, margin: 0, lineHeight: 1.5 }}>Every detail, measured.</p>
      </motion.div>

      {/* 60% Right */}
      <motion.div style={{
        ...beat3,
        position: 'absolute',
        right: '10%',
        maxWidth: '400px',
        textAlign: 'right',
      }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 500, margin: '0 0 1rem 0', letterSpacing: '-0.02em' }}>Layered Engineering.</h2>
        <p style={{ fontSize: '1.25rem', opacity: 0.7, margin: 0, lineHeight: 1.5 }}>See what's inside.</p>
      </motion.div>

      {/* 90% Centered */}
      <motion.div style={{
        ...beat4,
        position: 'absolute',
        width: '100%',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 500, margin: '0 0 1rem 0', letterSpacing: '-0.02em' }}>Assembled. Ready.</h2>
        <p style={{ fontSize: '1.25rem', opacity: 0.7, margin: 0, lineHeight: 1.5 }}>Scroll back to replay.</p>
      </motion.div>

    </div>
  );
}
