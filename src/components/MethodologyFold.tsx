import React from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

export default function MethodologyFold() {
  const columns = [
    {
      title: 'Business over Brief',
      desc: 'Every project begins with a discovery conversation. We dig into the real business challenges, market context, customer behaviour, and growth opportunities before we talk about design. Strategy creates clarity; clarity drives every decision that follows.'
    },
    {
      title: 'Thinking over Design',
      desc: 'Every project begins with a discovery conversation. We dig into the real business challenges, market context, customer behaviour, and growth opportunities before we talk about design. Strategy creates clarity; clarity drives every decision that follows.'
    },
    {
      title: 'System over Logo',
      desc: 'Every project begins with a discovery conversation. We dig into the real business challenges, market context, customer behaviour, and growth opportunities before we talk about design. Strategy creates clarity; clarity drives every decision that follows.'
    }
  ];

  return (
    <div style={{
      width: '100vw',
      backgroundColor: '#050505',
      color: '#fff',
      padding: '120px 5vw',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10,
      position: 'relative'
    }}>
      
      {/* Header Section */}
      <Reveal style={{ marginBottom: '80px' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '24px', color: '#FF00EE', textTransform: 'uppercase' }}>
          OUR METHODOLOGY
        </span>
        <h2 style={{
          fontFamily: 'var(--heading)',
          fontSize: '75px', // Make it large like the image
          fontWeight: 300,
          margin: 0,
          lineHeight: 1.1,
          letterSpacing: '-0.04em'
        }}>
          First <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Strategy</span><br/>
          Second <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Identity</span><br/>
          In that order, <span style={{ fontStyle: 'italic', fontWeight: 400 }}>always.</span>
        </h2>
      </Reveal>

      {/* Thin Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'rgba(255,0,238,0.5)', // Increased opacity for magenta line while keeping color
          transformOrigin: 'left',
          marginBottom: '80px'
        }}
      />

      {/* Columns Section */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        {columns.map((col, index) => (
          <Reveal
            key={index}
            delay={index * 0.1}
            style={{
              flex: '1',
              minWidth: '280px',
              display: 'flex',
              position: 'relative',
              paddingRight: index < columns.length - 1 ? '40px' : '0'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ margin: '0 0 20px 0', fontSize: '24px', fontWeight: 500, letterSpacing: '-0.02em' }}>
                {col.title}
              </h3>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, opacity: 0.7, letterSpacing: '-0.01em', maxWidth: '320px' }}>
                {col.desc}
              </p>
            </div>
            
            {/* Vertical Divider */}
            {index < columns.length - 1 && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: '1px',
                backgroundColor: 'rgba(255,255,255,0.25)' // more visible divider
              }} />
            )}
          </Reveal>
        ))}
      </div>

      {/* Buttons Section */}
      <Reveal delay={0.4} style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '24px',
        marginTop: '100px',
        flexWrap: 'wrap'
      }}>
        <button className="liquid-btn liquid-btn-transparent" style={{ borderRadius: '8px' }}>
          <span>IDENTITY PROCESS →</span>
        </button>
        <button className="liquid-btn liquid-btn-white" style={{ borderRadius: '8px' }}>
          <span>KNOW MORE ABOUT STRATEGY PROCESS →</span>
        </button>
      </Reveal>

    </div>
  );
}
