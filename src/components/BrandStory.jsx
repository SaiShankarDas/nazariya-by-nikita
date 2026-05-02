import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
  const sectionRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text from left
      gsap.fromTo('.story-text',
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Top Image - Clip Path Reveal
      gsap.fromTo('.story-img-1',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      );

      // Bottom Image - Clip Path Reveal
      gsap.fromTo('.story-img-2',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          delay: 0.3,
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
    <section ref={sectionRef} id="story" className="relative w-full py-32 px-4 md:px-8 lg:px-16 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed opacity-20 mix-blend-multiply grayscale"
        style={{ backgroundImage: 'url("/images/sambalpuri-saree/indian-model-sambalpuri-outfit-202605022029.webp")' }}
      ></div>
      <div className="absolute inset-0 bg-brand-creme/95"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        
        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center order-2 md:order-1">
          <div className="overflow-hidden pb-2 -mb-2 mb-8">
            <span className="story-text block font-sans uppercase text-xs tracking-widest text-brand-accent font-medium">
              Our Legacy
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-brand-mocha mb-8">
            <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="story-text block">Born in Sambalpur,</span></div>
            <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="story-text block italic font-light">worn globally.</span></div>
          </h2>

          <div className="space-y-6 mb-12">
            <p className="story-text font-sans text-brand-mocha/80 text-base leading-relaxed font-light">
              Nazariya by Nikita is a premium fashion destination dedicated to redefining traditional Indian wear. We believe that true luxury lies in authenticity and craftsmanship.
            </p>
            <p className="story-text font-sans text-brand-mocha/80 text-base leading-relaxed font-light">
              By blending the rich, handwoven heritage of Odia textiles with contemporary, modern silhouettes, we create garments that are not just clothes, but pieces of wearable art designed for the modern woman.
            </p>
          </div>

          <div className="story-text opacity-0 pt-4">
             <div className="font-serif italic text-3xl md:text-4xl text-brand-mocha/60 flex flex-col">
                <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium mb-4 text-brand-mocha/30">Founder & Creative Director</span>
                <span className="font-light tracking-widest">Nikita Mehra</span>
             </div>
          </div>
        </div>

        {/* Right: Images */}
        <div className="w-full md:w-1/2 relative h-[50vh] md:h-[70vh] order-1 md:order-2 flex items-center justify-center">
           <div className="story-img-1 absolute w-3/4 h-5/6 right-0 top-0 bg-brand-mocha/5 overflow-hidden hover-image cursor-none" style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
             <img 
               src="/images/behind-the-curtain/indian-artisans-weaving-sambalpu-202605022029-2.webp" 
               alt="Brand Story" 
               className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 hover:scale-105"
             />
           </div>
           <div className="story-img-2 absolute w-2/3 h-2/3 left-0 bottom-0 border-[12px] border-brand-creme overflow-hidden shadow-2xl hover-image cursor-none" style={{ clipPath: 'inset(0% 100% 0% 0%)' }}>
             <img 
               src="/images/fabric-and-desgin/sambalpuri-fabric-showing-textur-202605022029.webp" 
               alt="Fabric Detail" 
               className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
             />
           </div>
        </div>

      </div>
    </section>
  );
}
