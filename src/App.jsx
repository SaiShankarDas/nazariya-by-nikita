import React, { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandStory from './components/BrandStory';
import Collections from './components/Collections';
import ArtisanSection from './components/ArtisanSection';
import Bespoke from './components/Bespoke';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import InstagramReels from './components/InstagramReels';
import Testimonials from './components/Testimonials';
import FloatingCTA from './components/FloatingCTA';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="font-sans text-brand-mocha bg-brand-creme antialiased selection:bg-brand-accent/30 selection:text-brand-mocha">
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      
      {!isLoading && (
        <>
          <div className="noise-overlay" />
          <CustomCursor />
          <FloatingCTA />
          <Navbar />
          <main>
            <HeroSection />
            <BrandStory />
            <ArtisanSection />
            <Collections />
            <Bespoke />
            <Testimonials />
          </main>
          <InstagramReels />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
