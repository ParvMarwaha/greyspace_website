import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from './Reveal';

export default function ServicesFold() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const services = [
    {
      id: '01',
      title: 'Brand Strategy',
      shortDesc: 'The foundation of business growth.\nWe define the space you own and\nthe perception you command.',
      servicesList: ['Market Research', 'Positioning', 'Brand Architecture'],
      approach: 'We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth. We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth.',
      imageSrc1: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/65f42af89faf70b1fe749535_Threekings_Greyspace%20(5).webp',
      projectTitle1: 'Three Kings',
      projectCategory1: 'DIGITAL MARKETING',
      imageSrc2: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/67e5133fc34467f09baa9f58_Fouroz_GreySpace%20website_March_2025-01.webp',
      projectTitle2: 'Fouroz',
      projectCategory2: 'BRAND STRATEGY'
    },
    {
      id: '02',
      title: 'Brand Identity',
      shortDesc: 'The foundation of business growth.\nWe define the space you own and\nthe perception you command.',
      servicesList: ['Brand Positioning', 'Architecture', 'Visual Identity'],
      approach: 'We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth. We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth.',
      imageSrc1: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/67dbcdaaee4ab957353d1439_BG.webp',
      projectTitle1: 'Assembly',
      projectCategory1: 'BRAND IDENTITY',
      imageSrc2: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/680b57e002488b67524755c0_Group%209.webp',
      projectTitle2: 'RealPly',
      projectCategory2: 'BRAND IDENTITY'
    },
    {
      id: '03',
      title: 'Packaging Design',
      shortDesc: 'The foundation of business growth.\nWe define the space you own and\nthe perception you command.',
      servicesList: ['Structural Design', 'Labeling', 'Sustainability'],
      approach: 'We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth. We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth.',
      imageSrc1: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/674d807b1d87235e795a1cf6_Pork%20Crackle%20-%20Lemon%20Pepper.webp',
      projectTitle1: 'Pork Crackle',
      projectCategory1: 'PACKAGING',
      imageSrc2: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/63b2eab26b0e363a376398c0_Kafin%20-%20Coffee%20Can.webp',
      projectTitle2: 'Kafin',
      projectCategory2: 'PACKAGING'
    },
    {
      id: '04',
      title: 'UX Design',
      shortDesc: 'The foundation of business growth.\nWe define the space you own and\nthe perception you command.',
      servicesList: ['User Research', 'Wireframing', 'Prototyping'],
      approach: 'We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth. We build the infrastructure for growth, ensuring every brand decision is a multiplier for business growth.',
      imageSrc1: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/67d7e4e0bf3e871a2c883361_65cc8889fdaf1b519d2ac19b_BG_grandeur.webp',
      projectTitle1: 'Grandeur',
      projectCategory1: 'UI/UX',
      imageSrc2: 'https://cdn.prod.website-files.com/5fb66f27ac4ca524643ee14a/67e39c9fec659347dbd3ba09_Frame%2039.webp',
      projectTitle2: 'Diner Download',
      projectCategory2: 'UI/UX'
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
      <Reveal style={{ marginBottom: '80px' }}>
        <h3 className="eyebrow" style={{ marginBottom: '24px', color: '#FF00EE', opacity: 1, letterSpacing: '0.05em' }}>
          OUR SERVICES
        </h3>
        <h2 style={{
          fontFamily: 'var(--heading)',
          fontSize: '50px',
          fontWeight: 300,
          margin: 0,
          lineHeight: 1.1,
          letterSpacing: '-0.04em'
        }}>
          What we<br/>have to <span style={{ fontStyle: 'italic', fontWeight: 400 }}>offer to you.</span>
        </h2>
      </Reveal>

      <div style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
        
        {/* Accordion Container */}
        <div style={{ flex: 1 }}>
          {services.map((s, i) => {
            const isExpanded = expandedId === s.id;
            
            return (
              <Reveal 
                key={s.id}
                delay={i * 0.1}
                style={{
                  borderBottom: '1px solid rgba(255,255,255,0.2)',
                  position: 'relative'
                }}
              >

                {/* Header Row */}
                <motion.div 
                  onClick={() => setExpandedId(isExpanded ? null : s.id)}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  className="interactable"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '40px 0',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', width: '80px', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fff' }} />
                      <div style={{ width: '12px', height: '1px', backgroundColor: 'rgba(255,255,255,0.5)' }} />
                    </div>
                    <span style={{ color: isExpanded ? '#FF00EE' : '#fff', fontSize: '20px', fontWeight: 500, marginLeft: '16px' }}>{s.id}</span>
                  </div>
                  
                  <motion.h3 
                    className="heading-primary" 
                    variants={{
                      rest: { x: 0, color: '#fff' },
                      hover: { x: 16, color: '#FF00EE' }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ margin: 0, flex: 1 }}
                  >
                    {s.title}
                  </motion.h3>
                  
                  <p className="text-body" style={{ 
                    margin: 0, 
                    whiteSpace: 'pre-line',
                    width: '320px',
                    marginRight: '60px',
                    pointerEvents: 'none'
                  }}>
                    {s.shortDesc}
                  </p>
                  
                  {/* Icon */}
                  <motion.div 
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.15 }
                    }}
                    style={{ 
                      width: '40px', 
                      height: '40px', 
                      position: 'relative',
                      color: isExpanded ? '#FF00EE' : '#fff'
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: '50%', left: '0', right: '0',
                      height: '2px',
                      backgroundColor: 'currentColor',
                      transform: isExpanded ? 'rotate(45deg)' : 'none',
                      transition: 'transform 0.3s ease'
                    }} />
                    <div style={{
                      position: 'absolute',
                      top: '0', bottom: '0', left: '50%',
                      width: '2px',
                      backgroundColor: 'currentColor',
                      transform: isExpanded ? 'translateX(-50%) rotate(45deg)' : 'translateX(-50%)',
                      transition: 'transform 0.3s ease'
                    }} />
                  </motion.div>
                </motion.div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ paddingLeft: '80px', paddingBottom: '60px', paddingRight: '100px' }}>
                        
                        {/* Services List */}
                        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '24px', marginBottom: '24px' }}>
                          <span style={{ width: '150px', flexShrink: 0, fontSize: '12px', fontWeight: 500, letterSpacing: '0.05em' }}>Services</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '16px' }}>
                            {s.servicesList.map((srv, idx) => (
                              <React.Fragment key={idx}>
                                <span>{srv}</span>
                                {idx < s.servicesList.length - 1 && (
                                  <div style={{ width: '6px', height: '6px', backgroundColor: '#FF00EE' }} />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>

                        {/* Approach & Image Row */}
                        <div style={{ display: 'flex' }}>
                          <span style={{ width: '150px', flexShrink: 0, fontSize: '12px', fontWeight: 500, letterSpacing: '0.05em' }}>Approach</span>
                          
                          {/* Approach Text */}
                          <div style={{ flex: '0 0 350px', paddingRight: '40px' }}>
                            <p className="text-body" style={{ margin: 0 }}>
                              {s.approach}
                            </p>
                          </div>

                          {/* Image Boxes */}
                          <div style={{ flex: 1, display: 'flex', gap: '20px' }}>
                            <motion.div 
                              style={{ flex: 1, height: '240px', backgroundColor: '#111', overflow: 'hidden', position: 'relative', borderRadius: '4px' }}
                              whileHover="hover"
                              initial="rest"
                              animate="rest"
                            >
                              <img src={s.imageSrc1} alt={`${s.title} visual 1`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              <motion.div
                                variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                                transition={{ duration: 0.3 }}
                                style={{
                                  position: 'absolute', inset: 0,
                                  background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
                                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                                  padding: '24px', pointerEvents: 'none'
                                }}
                              >
                                <span style={{ color: '#FF00EE', fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '8px', textTransform: 'uppercase' }}>
                                  {s.projectCategory1}
                               </span>
                                <h4 style={{ color: '#fff', fontSize: '22px', margin: 0, fontFamily: 'var(--heading)', fontWeight: 400 }}>
                                  {s.projectTitle1}
                                </h4>
                              </motion.div>
                            </motion.div>
                            <motion.div 
                              style={{ flex: 1, height: '240px', backgroundColor: '#111', overflow: 'hidden', position: 'relative', borderRadius: '4px' }}
                              whileHover="hover"
                              initial="rest"
                              animate="rest"
                            >
                              <img src={s.imageSrc2} alt={`${s.title} visual 2`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              <motion.div
                                variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                                transition={{ duration: 0.3 }}
                                style={{
                                  position: 'absolute', inset: 0,
                                  background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
                                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                                  padding: '24px', pointerEvents: 'none'
                                }}
                              >
                                <span style={{ color: '#FF00EE', fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '8px', textTransform: 'uppercase' }}>
                                  {s.projectCategory2}
                               </span>
                                <h4 style={{ color: '#fff', fontSize: '22px', margin: 0, fontFamily: 'var(--heading)', fontWeight: 400 }}>
                                  {s.projectTitle2}
                                </h4>
                              </motion.div>
                            </motion.div>
                          </div>
                        </div>
                        
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
