import React from 'react';
import { MotionValue, motion, AnimatePresence } from 'framer-motion';

interface HeroSequenceProps {
  progress?: MotionValue<number>;
  showVideo: boolean;
  setShowVideo: (show: boolean) => void;
  hasPlayedOnce: boolean;
}

export default function HeroSequence({ progress, showVideo, setShowVideo, hasPlayedOnce }: HeroSequenceProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      if (!showVideo) {
        videoRef.current.pause();
      } else {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((e) => console.log('Video autoPlay prevented:', e));
        }
      }
    }
  }, [showVideo]);

  return (
    <div 
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, backgroundColor: '#050505', overflow: 'hidden' }}
    >
      
      {/* Base Static Image */}
      <div 
        style={{ 
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', 
          height: '100vh', 
          backgroundImage: 'url("/hero-bg.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'block',
          zIndex: 1
        }}
      />

      {/* Crossfade Video */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
            style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '100%',
              height: '100vh',
              zIndex: 2,
              cursor: 'none'
            }}
            className="video-pause-zone"
            onClick={(e) => {
              e.stopPropagation();
              setShowVideo(false);
            }}
          >
            <video
              ref={videoRef}
              src="/mainshowreel.mp4"
              autoPlay
              muted
              playsInline
              onEnded={() => {
                setShowVideo(false);
              }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                pointerEvents: 'none'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}

