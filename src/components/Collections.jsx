import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import imageData from '../data/images.json';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

const MarqueeGallery = ({ images, reverse }) => {
  // Duplicate images for seamless loop
  const allImages = [...images, ...images];

  return (
    <div className="w-full overflow-hidden">
      <div className={`flex gap-6 w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {allImages.map((img, idx) => (
          <div key={idx} className="relative flex-none w-[280px] md:w-[340px] overflow-hidden bg-brand-accent/10 hover-image cursor-none">
            <div className="aspect-[3/4] relative group">
              <img 
                src={img.src} 
                alt={img.title} 
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-mocha/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <span className="text-brand-creme font-sans uppercase text-xs tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CollectionBlock = ({ title, description, categories, reverse, marquee }) => {
  const blockRef = useRef(null);
  
  const images = imageData.filter(img => categories.includes(img.category));
  const displayImages = marquee ? images : images.slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveals
      gsap.fromTo(blockRef.current.querySelectorAll('.collection-text'),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: blockRef.current,
            start: 'top 80%',
          }
        }
      );

      // Image clip-path reveals
      gsap.fromTo(blockRef.current.querySelectorAll('.collection-image-container'),
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          stagger: 0.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: blockRef.current,
            start: 'top 70%',
          }
        }
      );
    }, blockRef);
    return () => ctx.revert();
  }, []);

  if (marquee) {
    return (
      <div ref={blockRef} className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24 mb-32`}>
        {/* Text Info */}
        <div className="w-full md:w-1/3 flex flex-col justify-center text-center md:text-left">
          <h3 className="collection-text font-serif text-3xl md:text-5xl text-brand-mocha mb-6">{title}</h3>
          <p className="collection-text font-sans text-brand-mocha/70 text-sm md:text-base leading-relaxed font-light mb-8">
            {description}
          </p>
          <div className="collection-text inline-block">
            <Magnetic>
              <button className="font-sans uppercase text-[10px] tracking-widest font-medium text-brand-mocha border-b border-brand-mocha pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors duration-300 p-4 -m-4">
                Explore Collection
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Marquee Image Gallery */}
        <div className="w-full md:w-2/3 collection-image-container" style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
          <MarqueeGallery images={displayImages} reverse={reverse} />
        </div>
      </div>
    );
  }

  return (
    <div ref={blockRef} className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24 mb-32`}>
      {/* Text Info */}
      <div className="w-full md:w-1/3 flex flex-col justify-center text-center md:text-left">
        <h3 className="collection-text font-serif text-3xl md:text-5xl text-brand-mocha mb-6">{title}</h3>
        <p className="collection-text font-sans text-brand-mocha/70 text-sm md:text-base leading-relaxed font-light mb-8">
          {description}
        </p>
        <div className="collection-text inline-block">
          <Magnetic>
            <button className="font-sans uppercase text-[10px] tracking-widest font-medium text-brand-mocha border-b border-brand-mocha pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors duration-300 p-4 -m-4">
              Explore Collection
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="w-full md:w-2/3 flex gap-4 md:gap-8 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
        {displayImages.map((img, idx) => (
          <div key={idx} className={`collection-image-container relative flex-none w-[75%] md:w-[45%] snap-center overflow-hidden bg-brand-accent/10 ${idx === 1 && !reverse ? 'mt-12' : idx === 1 && reverse ? '-mt-12' : ''}`} style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
            <div className="aspect-[3/4] relative group hover-image cursor-none">
              <img 
                src={img.src} 
                alt={img.title} 
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-mocha/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <span className="text-brand-creme font-sans uppercase text-xs tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Collections() {
  return (
    <section id="collections" className="w-full bg-brand-creme py-32 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="text-center mb-24 md:mb-40">
          <h2 className="font-serif text-5xl md:text-7xl text-brand-mocha mb-6">Our Collections</h2>
          <div className="w-24 h-[1px] bg-brand-accent mx-auto"></div>
        </div>

        <CollectionBlock 
          title="The Bridal Edit" 
          description="Exquisite craftsmanship for your most important day. Featuring rich fabrics, traditional lehengas, and detailed hand-embroidery designed to transcend time."
          categories={['bridal', 'lehenga']}
          marquee={true}
        />

        <CollectionBlock 
          title="Sambalpuri Elegance" 
          description="The pinnacle of handwoven artistry. Our authentic Sambalpuri Ikat sarees carry the legacy of Odia master weavers, presenting tradition in its purest form."
          categories={['sambalpuri saree', 'royal saree']}
          reverse={true}
          marquee={true}
        />

        <CollectionBlock 
          title="Modern Fusion" 
          description="Where heritage meets contemporary styling. Innovative silhouettes and Indo-Western cuts crafted from traditional textiles for the modern wardrobe."
          categories={['sambalpuri western fusion', 'western and bodycon dress']}
          marquee={true}
        />

      </div>
    </section>
  );
}
