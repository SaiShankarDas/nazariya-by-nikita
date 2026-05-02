import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in text with stagger
      gsap.fromTo('.hero-text-line', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: 'power4.out', delay: 0.2 }
      );

      // Parallax video effect
      gsap.to(videoRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
      
      // Zoom out effect on scroll for the whole section
      gsap.to(sectionRef.current, {
        scale: 0.95,
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-brand-mocha">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover scale-[1.1]" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="/images/bridal/bride-wearing-luxurious-outfit-202605022029.webp"
        >
          <source src="/videos/Woman_in_ethnic_wear_transformation_202605021956.mp4" type="video/mp4" />
          <source src="https://cdn.pixabay.com/video/2022/11/01/137357-766782415_large.mp4" type="video/mp4" />
        </video>
        {/* Subtle crème tint overlay */}
        <div className="absolute inset-0 bg-brand-creme/10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-black/30"></div> {/* Darken slightly for text readability */}
      </div>

      {/* Hero Text */}
      <div ref={textRef} className="relative z-10 text-center text-brand-creme select-none px-4">
        <h1 className="font-serif text-5xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tight">
          <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><div className="hero-text-line">Nazariya</div></div>
          <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><div className="hero-text-line italic font-light">by Nikita</div></div>
        </h1>
        <div className="mt-6 md:mt-8 overflow-hidden pb-2 -mb-2">
          <p className="hero-text-line font-sans uppercase text-[10px] md:text-sm tracking-[0.3em] font-medium text-brand-accent">
            Where Tradition Meets Tomorrow
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10">
        <span className="font-sans text-[8px] uppercase tracking-[0.4em] text-brand-creme/40">Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-brand-creme animate-scroll-line" />
        </div>
      </div>
    </section>
  );
}
