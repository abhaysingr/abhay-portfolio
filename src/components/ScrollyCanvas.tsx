'use client';

import { useScroll, useTransform, MotionValue } from 'framer-motion';
import { useEffect, useRef, useState, ReactNode, createContext } from 'react';

export const ScrollContext = createContext<MotionValue<number> | null>(null);

const FRAME_COUNT = 192;

function currentFrame(index: number) {
  return `/sequence/frame_${index.toString().padStart(3, '0')}_delay-0.041s.webp`;
}

interface ScrollyCanvasProps {
  children?: ReactNode;
}

export default function ScrollyCanvas({ children }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Map scroll progress to a frame index (0 to FRAME_COUNT - 1)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    let animationFrameId: number;

    const render = () => {
      const currIndex = Math.round(frameIndex.get());
      const img = images[currIndex];
      
      if (img && img.complete) {
        // Handle High-DPI displays
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        // object-fit: cover logic mapped to canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShiftX = (canvas.width - img.width * ratio) / 2;
        const centerShiftY = (canvas.height - img.height * ratio) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
          img,
          0, 0, img.width, img.height,
          centerShiftX, centerShiftY, img.width * ratio, img.height * ratio
        );
      }
    };

    // Initial render
    render();

    // Subscribe to scroll changes
    const unsubscribe = frameIndex.on('change', () => {
      animationFrameId = requestAnimationFrame(render);
    });

    const handleResize = () => {
      requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [images, frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />
        {/* The overlay is placed inside the sticky container so it remains visible on top of canvas */}
        <ScrollContext.Provider value={scrollYProgress}>
          {children}
        </ScrollContext.Provider>
      </div>
    </section>
  );
}
