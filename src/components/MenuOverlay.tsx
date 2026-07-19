import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroGradient from './HeroGradient';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const menuLinks = [
    { title: 'Work', href: '#' },
    { title: 'Services ↗', href: '#' },
    { title: 'About Us', href: '#' },
    { title: 'Careers', href: '#' },
    { title: 'Contact Us', href: '#' },
    { title: 'Insights', href: '#' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] } }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#050505',
            zIndex: 999, // Just below the navbar which is 1000
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          {/* Static minimal background resembling hero section */}
          <div style={{ 
            position: 'absolute', 
            inset: 0, 
            zIndex: 0, 
            backgroundColor: '#050505',
            overflow: 'hidden'
          }}>
            {/* Magenta streak */}
            <div style={{
              position: 'absolute',
              top: '55%',
              left: '50%',
              width: '120vw',
              height: '40vh',
              background: 'radial-gradient(ellipse at center, rgba(255,0,238,0.15) 0%, rgba(255,0,238,0) 60%)',
              transform: 'translate(-50%, -50%) rotate(-10deg)',
              filter: 'blur(80px)',
              pointerEvents: 'none'
            }}></div>
          </div>

          {/* Top padding to account for fixed Navbar */}
          <div style={{ height: '120px' }}></div>

          <div style={{
            display: 'flex',
            flex: 1,
            position: 'relative',
            zIndex: 1,
            width: '100%',
            height: '100%'
          }}>
            {/* Left Side: Large Navigation Links */}
            <div style={{
              flex: '0 0 65%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingLeft: '60px', // Base padding matching navbar
              paddingBottom: '8vh',
              borderRight: '1px solid rgba(255,255,255,0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                {/* Invisible spacer to perfectly match navbar logo width and gap */}
                <img src="/logo.webp" alt="spacer" style={{ height: '32px', visibility: 'hidden', pointerEvents: 'none' }} />
                <div style={{ width: '1px', visibility: 'hidden', pointerEvents: 'none' }}></div>
                
                {/* Menu Links */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {menuLinks.map((link, index) => (
                    <motion.div 
                      key={index} 
                      style={{ overflow: 'hidden' }}
                      initial={{ opacity: 1 }}
                    >
                      <motion.a
                        href={link.href}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20, transition: { duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] } }}
                        transition={{ duration: 0.7, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          fontSize: 'clamp(28px, 4vw, 48px)',
                          fontWeight: 500,
                          color: '#ffffff',
                          textDecoration: 'none',
                          margin: '12px 0',
                          letterSpacing: '-0.03em',
                          lineHeight: 1.1,
                          display: 'inline-flex',
                          alignItems: 'center',
                          width: 'fit-content',
                          transition: 'color 0.3s ease'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#FF00EE')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
                      >
                        {link.title === 'Services ↗' ? (
                          <>
                            Services <span style={{ fontSize: '0.4em', marginLeft: '12px', transform: 'translateY(-12px)' }}>↗</span>
                          </>
                        ) : (
                          link.title
                        )}
                      </motion.a>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Contact Info */}
            <div style={{
              flex: '1',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '0 5vw 16vh 5vw'
            }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.3, delay: 0.1, ease: [0.16, 1, 0.3, 1] } }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h4 style={{ color: '#FF00EE', fontSize: '14px', fontWeight: 400, margin: '0 0 20px 0', letterSpacing: '0.02em' }}>Follow Us</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
                  <a href="mailto:info@greyspacestudios.com" style={{ color: '#ffffff', textDecoration: 'none', fontSize: '14px', opacity: 0.7, letterSpacing: '0.01em', fontWeight: 300 }}>
                    info@greyspacestudios.com
                  </a>
                  <a href="tel:+919625365845" style={{ color: '#ffffff', textDecoration: 'none', fontSize: '14px', opacity: 0.7, letterSpacing: '0.01em', fontWeight: 300 }}>
                    +91 9625365845
                  </a>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  {[
                    { id: 'IG', name: 'Instagram' }, 
                    { id: 'BE', name: 'Behance' }, 
                    { id: 'LI', name: 'LinkedIn' }, 
                    { id: 'FB', name: 'Facebook' }, 
                    { id: 'WB', name: 'Web' }
                  ].map((social, i) => (
                    <a
                      key={i}
                      href="#"
                      style={{
                        width: '34px',
                        height: '34px',
                        border: '1px solid rgba(255,255,255,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        textDecoration: 'none',
                        fontSize: '10px',
                        fontWeight: 300,
                        transition: 'border-color 0.3s ease, color 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#FF00EE';
                        e.currentTarget.style.color = '#FF00EE';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                        e.currentTarget.style.color = '#ffffff';
                      }}
                    >
                      {social.id}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
