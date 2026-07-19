import React from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

export default function FooterFold() {
  return (
    <footer style={{
      width: '100vw',
      backgroundColor: '#050505',
      color: '#fff',
      padding: '120px 5vw 40px 5vw',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10,
      position: 'relative'
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '60px',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        paddingBottom: '80px',
        marginBottom: '40px'
      }}>
        
        {/* Left Column: Logo & Description */}
        <Reveal
          style={{ maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '32px' }}
        >
          <img src="/logo.webp" alt="Greyspace" style={{ height: '32px', width: 'auto', objectFit: 'contain', objectPosition: 'left' }} />
          <p className="text-body" style={{ margin: 0, opacity: 0.7, lineHeight: 1.5 }}>
            Brand strategy, identity, digital experience, and activation for businesses built for the long term.
          </p>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a href="https://www.instagram.com/greyspace.studio/" target="_blank" rel="noreferrer" style={{ opacity: 1, transition: 'opacity 0.2s' }}>
              <img width="24" height="24" alt="Instagram" src="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/5fb66f27ac4ca5c9623ee304_instagram-icon-white.svg" />
            </a>
            <a href="https://www.behance.net/greyspacestudios" target="_blank" rel="noreferrer" style={{ opacity: 1, transition: 'opacity 0.2s' }}>
              <img width="24" height="24" alt="Behance" src="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/5fb66f27ac4ca53ede3ee2fc_behance-icon-white.svg" />
            </a>
            <a href="https://www.linkedin.com/company/greyspacedesignstudios" target="_blank" rel="noreferrer" style={{ opacity: 1, transition: 'opacity 0.2s' }}>
              <img width="24" height="24" alt="LinkedIn" src="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/5fb66f27ac4ca5e2013ee301_linkedin-icon-white.svg" />
            </a>
            <a href="https://www.facebook.com/greyspace.designstudio" target="_blank" rel="noreferrer" style={{ opacity: 1, transition: 'opacity 0.2s' }}>
              <img width="24" height="24" alt="Facebook" src="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/5fb66f27ac4ca549f83ee2eb_facebook-icon-white.svg" />
            </a>
            <a href="https://dribbble.com/greyspacestudios" target="_blank" rel="noreferrer" style={{ opacity: 1, transition: 'opacity 0.2s' }}>
              <img width="24" height="24" alt="Dribbble" src="https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/5fb66f27ac4ca50e613ee2fe_dribbble-icon-white.svg" />
            </a>
          </div>
        </Reveal>

        {/* Right Columns: Links */}
        <Reveal
          delay={0.1}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '60px' }}
        >
          {/* Site */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px', opacity: 0.5, letterSpacing: '0.02em' }}>Site</span>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Home</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Work</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>About</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Careers</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Insights</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Contact</a>
          </div>

          {/* Services */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px', opacity: 0.5, letterSpacing: '0.02em' }}>Services</span>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Brand Strategy and Positioning</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Brand Identity Systems</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Packaging Design</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Digital Product and Experience Design</a>
            <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>Brand Activation and Growth</a>
          </div>

          {/* Locations & Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <span style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px', opacity: 0.5, letterSpacing: '0.02em' }}>Locations</span>
              <span style={{ fontSize: '16px', opacity: 0.8 }}>Delhi</span>
              <span style={{ fontSize: '16px', opacity: 0.8 }}>Mumbai</span>
              <span style={{ fontSize: '16px', opacity: 0.8 }}>Chicago</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <span style={{ fontSize: '18px', fontWeight: 500, marginBottom: '8px', opacity: 0.5, letterSpacing: '0.02em' }}>Contact</span>
              <a href="mailto:info@greyspacestudios.com" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>info@greyspacestudios.com</a>
              <a href="tel:+919625365845" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px', opacity: 0.8 }}>+91 9625365845</a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom Legal */}
      <Reveal
        delay={0.2}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: '14px', flexWrap: 'wrap', gap: '16px', opacity: 0.8 }}
      >
        <div>All Rights Reserved, <span>GreySpace Studios 2026</span></div>
        <a href="/greyspace-privacy-policy" style={{ color: '#fff', textDecoration: 'underline' }}>Privacy Policy</a>
      </Reveal>
    </footer>
  );
}
