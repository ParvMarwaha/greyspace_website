import React from 'react';
import Reveal from './Reveal';

export default function IntroFold() {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#050505',
      color: '#fff',
      padding: '120px 5vw',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', justifyContent: 'space-between', marginBottom: '160px' }}>
        
        {/* Left Column (Top) */}
        <Reveal style={{ flex: '1', minWidth: '300px' }}>
          <p className="eyebrow" style={{ margin: 0, lineHeight: 1.6, opacity: 0.6, letterSpacing: '0.1em' }}>
            FOR FOUNDERS,<br/>
            TEAMS,<br/>
            AND BUSINESSES<br/>
            BUILDING FOR<br/>
            THE LONG TERM
          </p>
        </Reveal>

        {/* Right Column (Top & Middle) */}
        <Reveal delay={0.1} style={{ flex: '2', minWidth: '400px', maxWidth: '800px' }}>
          <h2 style={{
            fontFamily: 'var(--heading)',
            fontSize: '75px',
            fontWeight: 300,
            margin: '0 0 40px 0',
            lineHeight: 1.1,
            letterSpacing: '-0.04em',
            maxWidth: '800px',
            color: '#fff'
          }}>
            Built for <span style={{ color: '#FF00EE', fontStyle: 'italic', fontWeight: 400 }}>Strategy</span><br/>
            Designed for <span style={{ color: '#FF00EE', fontStyle: 'italic', fontWeight: 400 }}>Growth</span>
          </h2>
          <p className="text-lead" style={{ margin: 0, fontSize: 'clamp(18px, 2.5vw, 24px)', lineHeight: 1.5, fontWeight: 300, opacity: 0.9 }}>
            We work with founders, CMO's, and corporates leaders to build brands that hold up under real business decisions. Stretagy-led, design-expressed, and built to scale coherently across every touchpoint. Our service is to find challenge from every angles and provide strategies and executions rich with ideas and persepective.
          </p>
        </Reveal>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        
        {/* Left Column (Bottom) */}
        <Reveal delay={0.2} style={{ flex: '1', minWidth: '300px' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--heading)', fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
            A partnership, not an agency<br/>
            type engagement
          </h3>
        </Reveal>

        {/* Right Column (Bottom) */}
        <Reveal delay={0.3} style={{ flex: '2', minWidth: '400px', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
          <button className="liquid-btn liquid-btn-white" style={{ minWidth: '240px', padding: '16px 32px', borderRadius: '8px' }}>
            <span>SHARE A BREIF WITH US →</span>
          </button>
          <button className="liquid-btn liquid-btn-transparent" style={{ minWidth: '240px', padding: '16px 32px', borderRadius: '8px' }}>
            <span>KNOW MORE →</span>
          </button>
        </Reveal>
      </div>
    </div>
  );
}
