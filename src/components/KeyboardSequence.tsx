import React, { useEffect, useRef, useState } from 'react';

interface KeyboardSequenceProps {
  progress: number;
}

const TOTAL_FRAMES = 240;

export default function KeyboardSequence({ progress }: KeyboardSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES + 1).fill(null));
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameString = i.toString().padStart(3, '0');
      img.src = `/sequence/ezgif-frame-${frameString}.png`;
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      imagesRef.current[i] = img;
    }
  }, []);

  // Draw frame on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate current frame index based on progress (0 to 1)
    let frameIndex = Math.floor(progress * (TOTAL_FRAMES - 1)) + 1;
    // Clamp
    frameIndex = Math.max(1, Math.min(TOTAL_FRAMES, frameIndex));

    const img = imagesRef.current[frameIndex];

    let animationFrameId: number;

    const render = () => {
      // Setup canvas size with device pixel ratio
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;

      if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
        canvas.style.width = `${displayWidth}px`;
        canvas.style.height = `${displayHeight}px`;
        ctx.scale(dpr, dpr);
      }

      ctx.clearRect(0, 0, displayWidth, displayHeight);

      if (img && img.complete && img.naturalWidth !== 0) {
        // Implement object-fit: cover logic to fill screensize
        const imgRatio = img.width / img.height;
        const canvasRatio = displayWidth / displayHeight;
        
        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
          // Image is wider than canvas relative to height, match height and crop width
          drawHeight = displayHeight;
          drawWidth = displayHeight * imgRatio;
          offsetX = (displayWidth - drawWidth) / 2;
          offsetY = 0;
        } else {
          // Image is taller than canvas relative to width, match width and crop height
          drawWidth = displayWidth;
          drawHeight = displayWidth / imgRatio;
          offsetX = 0;
          offsetY = (displayHeight - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [progress, imagesLoaded]);

  // Optionally show a subtle loading state until all frames load
  // But for a seamless experience, we can just draw what we have
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 10, pointerEvents: 'none' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
}
