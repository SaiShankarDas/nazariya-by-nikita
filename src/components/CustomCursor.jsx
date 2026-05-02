import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const cursor = document.getElementById('custom-cursor');
    
    // Check if device supports hover (desktop)
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktop) {
      if (cursor) cursor.style.display = 'none';
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Smooth follow using GSAP ticker
    const updateCursor = () => {
      // Ease factor (lower is smoother/slower)
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      
      gsap.set(cursor, {
        x: cursorX,
        y: cursorY,
      });
    };

    gsap.ticker.add(updateCursor);

    // Handle hover states
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a') || target.closest('button') || target.closest('input');
      const isImage = target.closest('.hover-image');
      const isVideo = target.closest('video');

      if (isImage || isVideo) {
        setIsHovering(true);
        setCursorText(isVideo ? 'PLAY' : 'VIEW');
        gsap.to(cursor, { scale: 3.5, backgroundColor: 'rgba(255, 255, 255, 0.9)', mixBlendMode: 'normal', duration: 0.3 });
      } else if (isInteractive) {
        setIsHovering(true);
        setCursorText('');
        gsap.to(cursor, { scale: 2, backgroundColor: 'rgba(212, 126, 48, 0.5)', mixBlendMode: 'difference', duration: 0.3 });
      } else {
        setIsHovering(false);
        setCursorText('');
        gsap.to(cursor, { scale: 1, backgroundColor: '#D47E30', mixBlendMode: 'difference', duration: 0.3 });
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      gsap.ticker.remove(updateCursor);
    };
  }, []);

  return (
    <div 
      id="custom-cursor" 
      className="fixed top-0 left-0 w-4 h-4 bg-brand-accent rounded-full pointer-events-none z-[9999] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:flex"
      style={{ willChange: 'transform' }}
    >
      <span className="text-[4px] font-sans font-bold text-brand-mocha tracking-tighter pointer-events-none">
        {cursorText}
      </span>
    </div>
  );
}
