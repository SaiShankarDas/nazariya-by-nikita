import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Bespoke() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background
      gsap.fromTo('.bespoke-bg',
        { y: -100 },
        {
          y: 100,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // Text slides up
      gsap.fromTo('.bespoke-text',
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Left image - Clip Path Reveal
      gsap.fromTo('.bespoke-img-left-container',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
          }
        }
      );

      // Right image - Clip Path Reveal
      gsap.fromTo('.bespoke-img-right-container',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          delay: 0.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="bespoke" className="relative w-full py-32 px-4 md:px-8 lg:px-16 text-brand-creme overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/customized-design/designer-interacting-with-client-202605022029-4.webp" 
          alt="Bespoke Background" 
          className="bespoke-bg w-full h-[120%] object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-brand-mocha/90"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto flex flex-col items-center text-center">
        
        <div className="overflow-hidden pb-2 -mb-2 mb-8">
          <span className="bespoke-text block font-sans uppercase text-xs tracking-widest text-brand-accent font-medium">
            The Expert Touch
          </span>
        </div>
        
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight mb-12 max-w-4xl">
          <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="bespoke-text block">Bespoke Tailoring</span></div>
          <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="bespoke-text block italic font-light">& Custom Design</span></div>
        </h2>

        <div className="overflow-hidden pb-2 -mb-2 mb-24">
          <p className="bespoke-text font-sans text-brand-creme/80 text-base leading-relaxed font-light max-w-2xl mx-auto">
            Your vision, our craftsmanship. Beyond our ready-to-wear collections, Nazariya by Nikita offers exclusive bespoke services. From bridal trousseaus to custom fusion silhouettes, we tailor every detail to perfection.
          </p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-8 justify-center">
          <div className="bespoke-img-left-container w-full md:w-1/3 aspect-[4/5] bg-black/20 overflow-hidden relative group hover-image cursor-none" style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
            <img 
              src="/images/customized-design/fashion-designer-presenting-desi-202605022029-3.webp" 
              alt="Custom Design" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          </div>
          <div className="bespoke-img-right-container w-full md:w-1/3 aspect-[4/5] bg-black/20 overflow-hidden relative group md:mt-16 hover-image cursor-none" style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
            <img 
              src="/images/expert-touch/fashion-designer-sketching-samba-202605022029.webp" 
              alt="Expert Touch" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
