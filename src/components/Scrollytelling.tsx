import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './Navbar';
import HeroGradient from './HeroGradient';
import KeyboardSequence from './KeyboardSequence';
import OverlayStory from './OverlayStory';
import CustomCursor from './CustomCursor';
import { motion, useScroll, useMotionValueEvent, useTransform, AnimatePresence, useSpring } from 'framer-motion';

import IntroFold from './IntroFold';
import ClientsFold from './ClientsFold';
import WorkFold from './WorkFold';
import ServicesFold from './ServicesFold';
import MethodologyFold from './MethodologyFold';
import TeamFold from './TeamFold';
import InsightsFold from './InsightsFold';
import AIFold from './AIFold';
import ContactFold from './ContactFold';
import FooterFold from './FooterFold';
import HeroSequence from './HeroSequence';

export default function Scrollytelling() {
  const requestRef = useRef<number>();
  const lenisRef = useRef<Lenis | null>(null);
  
  // State for triggering the hero video after 3 seconds
  const [showVideo, setShowVideo] = useState(false);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // Lock scroll until the video has started playing for the very first time
  const isScrollLocked = !hasPlayedOnce;
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
      setHasPlayedOnce(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const { scrollY } = useScroll();

  // Auto-pause video and switch back to hero layout ONLY AFTER the user 
  // has scrolled down far enough that the overlap covers the hero section.
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (showVideo && latest > window.innerHeight * 1.2) {
      setShowVideo(false);
    }
    
    if (latest > 800) {
      if (!showBackToTop) setShowBackToTop(true);
    } else {
      if (showBackToTop) setShowBackToTop(false);
    }
  });

  // Track scroll progress for the combined Hero + Intro sequence
  const combinedRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: combinedProgress } = useScroll({
    target: combinedRef,
    offset: ["start start", "end end"]
  });
  
  // Smooth out the scroll progress for a premium, ease-in-ease-out overlap feel
  const smoothProgress = useSpring(combinedProgress, { damping: 25, stiffness: 120, mass: 0.5 });
  
  // Fade and blur canvas immediately as scroll starts
  const canvasOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);
  const canvasScale = useTransform(smoothProgress, [0, 0.5], [1.05, 1]);
  const canvasFilter = useTransform(smoothProgress, [0, 0.4], ['blur(0px) brightness(1)', 'blur(20px) brightness(0.2)']);
  
  // Text fades out immediately and drifts up slightly for a modern feel
  const heroTextOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const heroTextY = useTransform(smoothProgress, [0, 0.3], [0, -150]);
  
  // Parallax intro fold upward for a slow, smooth overlap
  const introY = useTransform(smoothProgress, [0, 0.6], [150, 0]);

  // Floating Elements Opacities & Y movements
  const badge1Opacity = useTransform(combinedProgress, [0.1, 0.2, 0.5, 0.6], [0, 1, 1, 0]);
  const badge1Y = useTransform(combinedProgress, [0.1, 0.6], [50, -50]);

  const badge2Opacity = useTransform(combinedProgress, [0.25, 0.35, 0.55, 0.66], [0, 1, 1, 0]);
  const badge2Y = useTransform(combinedProgress, [0.25, 0.66], [50, -50]);

  const badge3Opacity = useTransform(combinedProgress, [0.4, 0.5, 0.6, 0.66], [0, 1, 1, 0]);
  const badge3Y = useTransform(combinedProgress, [0.4, 0.66], [50, -50]);
  
  const backgroundY = useTransform(scrollY, [0, 1000], ['0%', '30%']);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05, // Slower, heavier lerp for maximum smoothness
      wheelMultiplier: 0.7, // Slower physical scroll speed
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestRef.current = requestAnimationFrame(raf);
    }
    
    requestRef.current = requestAnimationFrame(raf);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      lenis.destroy();
    };
  }, []);

  // Lock/Unlock scroll effect
  useEffect(() => {
    if (isScrollLocked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [isScrollLocked]);

  return (
    <div style={{ backgroundColor: '#050505', minHeight: '100vh', width: '100%' }}>
      <CustomCursor />
      
      {/* Navbar (Fixed) */}
      <Navbar hideNavbar={showVideo} />

      {/* Combined Hero + Intro Section */}
      <div ref={combinedRef} style={{ position: 'relative', backgroundColor: '#050505' }}>
        
        {/* Sticky Canvas Background (Stays across both sections, fades at the end) */}
        <motion.div style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          zIndex: 0,
          opacity: canvasOpacity,
          scale: canvasScale,
          filter: canvasFilter,
          overflow: 'hidden'
        }}>
          {/* Animated Background to replace static feel */}
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1.1, 1],
              x: ['0%', '-5%', '5%', '0%'],
              y: ['0%', '5%', '-5%', '0%'],
              rotate: [0, 2, -2, 0],
              opacity: [0.3, 1, 0.3],
              filter: [
                'hue-rotate(0deg) brightness(1)',
                'hue-rotate(15deg) brightness(1.6)',
                'hue-rotate(-15deg) brightness(0.8)',
                'hue-rotate(0deg) brightness(1)'
              ]
            }}
            transition={{
              duration: 10,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            style={{ 
              position: 'absolute', 
              top: '-15%', 
              left: '-15%', 
              width: '130%', 
              height: '130%',
              backgroundImage: 'url(/bg3.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} 
          />
          <HeroSequence 
            progress={combinedProgress} 
            showVideo={showVideo} 
            setShowVideo={setShowVideo}
            hasPlayedOnce={hasPlayedOnce}
          />
        </motion.div>

        {/* 1. Hero Content (Sticky wrapper so it fades instead of natively scrolling away) */}
        <div 
          className={!showVideo && hasPlayedOnce ? "video-play-zone" : ""}
          onClick={() => {
            if (!showVideo && hasPlayedOnce) {
              setShowVideo(true);
            }
          }}
          style={{ 
            position: 'sticky', 
            top: 0,
            height: '100vh', 
            width: '100%', 
            marginTop: '-100vh',
            zIndex: 10,
            pointerEvents: showVideo ? 'none' : 'auto', // Pass through to video when playing
            cursor: (!showVideo && hasPlayedOnce) ? 'none' : 'auto'
          }}
        >
          {/* Text container for Hero */}
          <div style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none'
          }}>
            {/* MAIN TEXT */}
            <AnimatePresence>
              {!showVideo && (
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.4 } },
                    exit: { opacity: 0, filter: 'blur(15px)', scale: 0.95, transition: { duration: 1.2, ease: "easeInOut" } }
                  }}
                  style={{ 
                    position: 'relative', 
                    zIndex: 10, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'flex-start', 
                    pointerEvents: 'auto',
                    opacity: heroTextOpacity,
                    y: heroTextY
                  }}
                >
                  <h1 style={{ 
                    fontSize: 'clamp(50px, 6vw, 72px)',
                    fontWeight: 300, 
                    margin: '0 0 48px 0', 
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '4px',
                    fontFamily: '"Overused Grotesk", sans-serif',
                    letterSpacing: '-0.05em',
                    lineHeight: 1.05,
                    color: '#ffffff'
                  }}>
                    <motion.span variants={{ hidden: { opacity: 0, y: 40, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } } }} style={{ marginLeft: '0px' }}>
                      We <span style={{ fontStyle: 'italic', color: '#FF00EE', fontWeight: 400 }}>build</span> brands
                    </motion.span>
                    <motion.span variants={{ hidden: { opacity: 0, y: 40, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } } }} style={{ marginLeft: '120px' }}>
                      designed to drive
                    </motion.span>
                    <motion.span variants={{ hidden: { opacity: 0, y: 40, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } } }} style={{ marginLeft: '80px' }}>
                      <span style={{ fontStyle: 'italic', color: '#FF00EE', fontWeight: 400 }}>business</span> growth
                    </motion.span>
                  </h1>

                  <motion.p 
                    variants={{ hidden: { opacity: 0, y: 20, filter: 'blur(5px)' }, visible: { opacity: 0.85, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } } }}
                    style={{
                      fontSize: '16px',
                      lineHeight: 1.6,
                      maxWidth: '460px',
                      textAlign: 'left',
                      margin: 0,
                      marginTop: '40px',
                      letterSpacing: '-0.05em',
                      pointerEvents: 'auto',
                      alignSelf: 'flex-end',
                      fontFamily: '"Overused Grotesk", sans-serif',
                      color: '#ffffff'
                    }}
                  >
                    We work with founders, CMOs, and corporate leaders<br />
                    to build brands that hold up under real business<br />
                    decisions. Strategy-led, design-expressed, and built to<br />
                    scale coherently across every touchpoint.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* FLOATING SUPPORTING ELEMENTS REMOVED */}
          </div>
        </div>

        {/* 2. Intro Section (Wrapped for Premium Overlap & Sticky behavior) */}
        <motion.div 
          style={{ 
            position: 'sticky',
            top: 0,
            zIndex: 20,
            borderTopLeftRadius: '40px',
            borderTopRightRadius: '40px',
            overflow: 'hidden',
            backgroundColor: '#050505',
            boxShadow: '0px -10px 40px rgba(0,0,0,0.6)',
            y: introY,
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <IntroFold />
        </motion.div>

        {/* Spacer to keep IntroFold sticky for a moment before moving on */}
        <div style={{ height: '50vh', width: '100%' }} />
      </div>

      {/* 3. Clients Section */}
      <ClientsFold />

      {/* 5. Remaining Page Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <WorkFold />
        <ServicesFold />
        <TeamFold />
        <MethodologyFold />
        <InsightsFold />
        <AIFold />
        <ContactFold />
        <FooterFold />
      </div>
      
      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              position: 'fixed',
              bottom: '40px',
              right: '40px',
              zIndex: 1000,
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
            className="interactable"
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
