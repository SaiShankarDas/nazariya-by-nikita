import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    name: "Nikesh Kumar Mishra",
    text: "Best in design and customer service. The owner seems to know his craft pretty well.",
    source: "Google Review"
  },
  {
    name: "Mahima Varu",
    text: "Classy store and the best of pieces. Loved it!!",
    source: "Google Review"
  },
  {
    name: "S. Das",
    text: "Each piece tells a story of craftsmanship and tradition. A truly premium experience.",
    source: "Verified Client"
  }
];

export default function Testimonials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.review-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 bg-brand-creme text-brand-mocha px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="block font-sans uppercase text-xs tracking-widest text-brand-accent font-medium mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-mocha">
            Client <span className="italic font-light">Diaries</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {REVIEWS.map((review, index) => (
            <div key={index} className="review-card flex flex-col items-center text-center p-8 border border-brand-mocha/5 rounded-xl hover:bg-white hover:shadow-xl transition-all duration-500">
              <div className="flex gap-1 mb-6 text-brand-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="font-serif text-xl md:text-2xl leading-relaxed italic mb-8">
                "{review.text}"
              </p>
              <div>
                <p className="font-sans text-sm tracking-widest uppercase font-medium">
                  {review.name}
                </p>
                <p className="font-sans text-xs text-brand-mocha/40 mt-1 uppercase tracking-tighter">
                  {review.source}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
