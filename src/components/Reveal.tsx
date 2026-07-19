import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}

export default function Reveal({ children, delay = 0, direction = 'up', className = '', style = {} }: RevealProps) {
  const getInitialY = () => {
    if (direction === 'up') return 30;
    if (direction === 'down') return -30;
    return 0;
  };

  const getInitialX = () => {
    if (direction === 'left') return 30;
    if (direction === 'right') return -30;
    return 0;
  };

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ 
        opacity: 0, 
        y: getInitialY(), 
        x: getInitialX(), 
        filter: 'blur(12px)',
        scale: 0.96,
        rotateX: direction === 'up' ? 15 : 0
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0, 
        filter: 'blur(0px)',
        scale: 1,
        rotateX: 0
      }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1], 
        delay 
      }}
    >
      {children}
    </motion.div>
  );
}
