import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import MenuOverlay from './MenuOverlay';

interface NavbarProps {
  hideNavbar?: boolean;
}

export default function Navbar({ hideNavbar = false }: NavbarProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [isHovered, setIsHovered] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (menuOpen) return; // Prevent navbar from hiding while menu is open
    
    const previous = scrollY.getPrevious() || 0;
    
    if (latest <= 50) {
      setIsScrolled(false);
    } else {
      if (latest > previous) {
        // Scrolling down
        setIsScrolled(true);
      } else if (latest < previous) {
        // Scrolling up
        setIsScrolled(false);
      }
    }
  });

  return (
    <>
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <motion.nav 
        initial={false}
        animate={{
          width: (isScrolled && !menuOpen) ? 'calc(100vw - 200px)' : '100vw',
          top: (isScrolled && !menuOpen) ? '24px' : '0px',
          borderRadius: (isScrolled && !menuOpen) ? '24px' : '0px',
          padding: (isScrolled && !menuOpen) ? '12px 32px' : '30px 60px',
          backgroundColor: (isScrolled && !menuOpen) ? 'rgba(20, 20, 20, 0.4)' : '#050505',
          border: (isScrolled && !menuOpen) ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
          opacity: hideNavbar ? 0 : 1
        }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed',
          left: '50%',
          x: '-50%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1000, // Sits above MenuOverlay (999)
          fontFamily: '"Overused Grotesk", sans-serif',
          color: '#ffffff',
          boxSizing: 'border-box',
          pointerEvents: hideNavbar ? 'none' : 'auto',
          backdropFilter: (isScrolled && !menuOpen) ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: (isScrolled && !menuOpen) ? 'blur(16px)' : 'none',
        }}
      >
        {/* Left side: Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <img 
            src="/logo.webp" 
            alt="Greyspace" 
            style={{ height: '32px', cursor: 'pointer' }} 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
          <div style={{ width: '1px', height: '40px', backgroundColor: 'rgba(255,255,255,0.3)' }}></div>
          <div style={{ fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.15em', opacity: 0.8, textTransform: 'uppercase', lineHeight: 1.5 }}>
            STRATEGY LED<br />BRAND TRANSFORMATION
          </div>
        </div>

        {/* Right side: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a 
            role="button"
            className="liquid-btn liquid-btn-white interactable"
            style={{ padding: '14px 32px', fontSize: '14px', pointerEvents: 'auto', textDecoration: 'none' }}
          >
            <span>CONTACT US</span>
          </a>
          
          <a 
            role="button"
            className="liquid-btn liquid-btn-transparent interactable"
            style={{ padding: '14px 32px', fontSize: '14px', pointerEvents: 'auto', textDecoration: 'none' }}
          >
            <span>CAREERS</span>
          </a>
          
          <button 
              className="interactable"
              onClick={() => setMenuOpen(!menuOpen)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                width: '32px',
                height: '32px',
                marginLeft: '24px',
                padding: 0,
                position: 'relative'
              }}
            >
              {menuOpen ? (
                <>
                  <span style={{ 
                    position: 'absolute', width: '24px', height: '1.5px', backgroundColor: isHovered ? '#FF00EE' : '#fff', 
                    transform: isHovered ? 'rotate(135deg)' : 'rotate(45deg)', 
                    transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)' 
                  }}></span>
                  <span style={{ 
                    position: 'absolute', width: '24px', height: '1.5px', backgroundColor: isHovered ? '#FF00EE' : '#fff', 
                    transform: isHovered ? 'rotate(45deg)' : 'rotate(-45deg)', 
                    transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)' 
                  }}></span>
                </>
              ) : (
                <>
                  <span style={{ 
                    width: '24px', height: '1.5px', backgroundColor: isHovered ? '#FF00EE' : '#fff', display: 'block', margin: '2.5px 0', 
                    transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
                    transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)' 
                  }}></span>
                  <span style={{ 
                    width: '24px', height: '1.5px', backgroundColor: isHovered ? '#FF00EE' : '#fff', display: 'block', margin: '2.5px 0', 
                    transform: isHovered ? 'translateX(-3px)' : 'translateX(0)',
                    transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)' 
                  }}></span>
                  <span style={{ 
                    width: '24px', height: '1.5px', backgroundColor: isHovered ? '#FF00EE' : '#fff', display: 'block', margin: '2.5px 0', 
                    transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
                    transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)' 
                  }}></span>
                </>
              )}
            </button>
        </div>
      </motion.nav>
    </>
  );
}
