import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ArtisanSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveals
      gsap.fromTo('.artisan-text',
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );

      // Video clip-path reveal
      gsap.fromTo('.artisan-video-container',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.8,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-brand-muted py-24 md:py-48 px-4 md:px-8 lg:px-16" id="craftsmanship">
      <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 lg:gap-32">
        
        {/* Left: Video */}
        <div className="artisan-video-container w-full md:w-1/2 h-[60vh] md:h-[80vh] overflow-hidden rounded-sm relative" style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
          <video 
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover" 
            autoPlay 
            muted 
            loop 
            playsInline
            poster="/images/behind-the-curtain/indian-artisans-weaving-sambalpu-202605022029-2.webp"
          >
            <source src="/videos/Woman_in_ethnic_wear_transformation_202605021956.mp4" type="video/mp4" />
            <source src="https://cdn.pixabay.com/video/2020/05/18/40061-424754593_large.mp4" type="video/mp4" />
          </video>
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-brand-mocha/10 mix-blend-multiply"></div>
        </div>

        {/* Right: Typography */}
        <div ref={textRef} className="w-full md:w-1/2 flex flex-col justify-center">
          <div className="overflow-hidden pb-2 -mb-2 mb-8">
            <span className="artisan-text block font-sans uppercase text-xs tracking-widest text-brand-accent font-medium">
              Odisha's Masterpieces
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight text-brand-creme">
            <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="artisan-text block">Rooted in</span></div>
            <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="artisan-text block italic font-light">tradition,</span></div>
            <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="artisan-text block">styled for</span></div>
            <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="artisan-text block italic font-light">today.</span></div>
          </h2>

          <div className="overflow-hidden pb-2 -mb-2 mt-12">
            <p className="artisan-text font-sans text-brand-creme/80 text-sm md:text-base leading-relaxed max-w-md font-light">
              We collaborate with master weavers from Sambalpur, preserving the centuries-old Ikat techniques. 
              Our commitment bridges the gap between the heritage of the handloom and contemporary fashion silhouettes.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
