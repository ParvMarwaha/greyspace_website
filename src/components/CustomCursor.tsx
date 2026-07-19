import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isVideoPauseHover, setIsVideoPauseHover] = useState(false);
  const [isVideoPlayHover, setIsVideoPlayHover] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for the outer circle
  const springX = useSpring(cursorX, { damping: 25, stiffness: 200, mass: 0.5 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsHidden(false);
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    const handleInteractableHover = () => setIsHovering(true);
    const handleInteractableLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', moveCursor);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    // Use event delegation for interactables
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Ensure play/pause cursor ONLY appears in the hero section
      const isHeroVisible = window.scrollY < window.innerHeight * 0.8;
      
      if (isHeroVisible && target.closest('.video-pause-zone')) {
        setIsVideoPauseHover(true);
      } else {
        setIsVideoPauseHover(false);
      }

      if (isHeroVisible && target.closest('.video-play-zone')) {
        setIsVideoPlayHover(true);
      } else {
        setIsVideoPlayHover(false);
      }

      if (target.closest('a') || target.closest('button') || target.closest('.interactable')) {
        handleInteractableHover();
      } else {
        handleInteractableLeave();
      }
    };

    const handleScroll = () => {
      // If user scrolls out of hero section without moving mouse, force reset
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVideoPauseHover(false);
        setIsVideoPlayHover(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [cursorX, cursorY]);

  // Hide default cursor on body if not touch
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) {
      document.body.style.cursor = 'none';
      
      // Ensure all buttons/links also hide default cursor so our custom one shows
      const style = document.createElement('style');
      style.innerHTML = `
        * { cursor: none !important; }
      `;
      document.head.appendChild(style);

      return () => {
        document.body.style.cursor = 'auto';
        document.head.removeChild(style);
      };
    }
  }, []);

  if (isHidden) return null;

  return (
    <>
      {/* Small dot that perfectly tracks cursor */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: '#FF00EE',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: (isVideoPauseHover || isVideoPlayHover) ? 0 : 1
        }}
      />

      {/* Outer trailing circle that expands on hover (or becomes a button on video) */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: '1px solid rgba(255, 0, 238, 0.5)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          whiteSpace: 'nowrap'
        }}
        animate={{
          width: (isVideoPauseHover || isVideoPlayHover) ? '180px' : '40px',
          height: (isVideoPauseHover || isVideoPlayHover) ? '56px' : '40px',
          borderRadius: (isVideoPauseHover || isVideoPlayHover) ? '28px' : '50%',
          scale: (isHovering && !isVideoPauseHover && !isVideoPlayHover) ? 1.5 : 1,
          backgroundColor: isVideoPlayHover ? '#FFFFFF' : (isVideoPauseHover ? '#FF00EE' : ((isHovering && !isVideoPauseHover && !isVideoPlayHover) ? 'rgba(255, 0, 238, 0.1)' : 'transparent')),
          borderColor: (isHovering || isVideoPauseHover || isVideoPlayHover) ? 'rgba(255, 0, 238, 0)' : 'rgba(255, 0, 238, 0.5)',
          boxShadow: (isVideoPauseHover || isVideoPlayHover) ? '0px 10px 30px rgba(0,0,0,0.3)' : 'none'
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: (isVideoPauseHover || isVideoPlayHover) ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{
            color: isVideoPlayHover ? '#000000' : '#ffffff',
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          {isVideoPlayHover ? 'PLAY SHOWREEL' : 'PAUSE SHOWREEL'}
        </motion.span>
      </motion.div>
    </>
  );
}
