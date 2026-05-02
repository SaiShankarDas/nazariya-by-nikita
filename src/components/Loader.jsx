import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const counter = { value: 0 };
    
    // Animate the counter from 0 to 100
    gsap.to(counter, {
      value: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.round(counter.value));
      },
      onComplete: () => {
        // Fade out the loader
        gsap.to(".loader-container", {
          opacity: 0,
          duration: 0.8,
          delay: 0.5,
          ease: "power2.inOut",
          onComplete: onComplete
        });
      }
    });
  }, [onComplete]);

  return (
    <div className="loader-container fixed inset-0 z-[10000] bg-brand-creme flex flex-col items-center justify-center">
      <div className="w-48 h-48 mb-8">
        <DotLottieReact
          src="/animations/sewing-tools.lottie"
          loop
          autoplay
        />
      </div>
      
      <div className="flex flex-col items-center">
        <div className="font-serif text-6xl md:text-8xl text-brand-mocha mb-2">
          {progress}%
        </div>
        <div className="w-48 h-[1px] bg-brand-mocha/20 relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-brand-accent transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 font-sans uppercase text-[10px] tracking-[0.3em] text-brand-mocha/50">
          Curating Tradition
        </div>
      </div>
    </div>
  );
}
