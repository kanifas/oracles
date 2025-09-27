"use client";
import { useEffect, useRef, useState } from 'react';
import Masonry from 'masonry-layout';

interface MasonryLayoutProps {
  containerId: string;
  itemSelector: string;
  columnWidth: string;
  gutter?: number;
  horizontalOrder?: boolean;
  percentPosition?: boolean;
  children: React.ReactNode;
}

export default function MasonryLayout({
  containerId,
  itemSelector,
  columnWidth,
  gutter = 20,
  horizontalOrder = true,
  percentPosition = true,
  children
}: MasonryLayoutProps) {
  const masonryInstance = useRef<Masonry | null>(null);
  const [isMasonryReady, setIsMasonryReady] = useState(false);

  useEffect(() => {
    let msnry: Masonry;
    
    const initMasonry = async () => {
      const Masonry = (await import('masonry-layout')).default;
      
      msnry = new Masonry(`#${containerId}`, {
        itemSelector: itemSelector,
        columnWidth: columnWidth,
        gutter: gutter,
        horizontalOrder: horizontalOrder,
        percentPosition: percentPosition
      });

      masonryInstance.current = msnry;
      setIsMasonryReady(true);
    };

    const handleResize = () => {
      if (masonryInstance.current) {
        masonryInstance.current.layout();
      }
    };

    initMasonry();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (masonryInstance.current) {
        masonryInstance.current.destroy();
      }
    };
  }, [containerId, itemSelector, columnWidth, gutter, horizontalOrder, percentPosition]);

  return (
    <div 
      id={containerId}
      style={{ 
        opacity: isMasonryReady ? 1 : 0,
        transition: 'opacity 0.3s ease'
      }}
    >
      {children}
    </div>
  );
}
