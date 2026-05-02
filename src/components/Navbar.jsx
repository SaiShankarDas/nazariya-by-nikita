import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Navbar() {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    // Simple fade in for navbar
    gsap.fromTo(navRef.current, 
      { y: -20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(menuRef.current, { x: 0, duration: 0.8, ease: 'power4.inOut' });
      gsap.fromTo(linksRef.current, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.3, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(menuRef.current, { x: '100%', duration: 0.8, ease: 'power4.inOut' });
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Story', href: '#story' },
    { name: 'Collections', href: '#collections' },
    { name: 'Bespoke', href: '#bespoke' },
    { name: 'Inquire', href: '#inquire' }
  ];

  return (
    <>
      <nav 
        ref={navRef}
        className="fixed top-0 left-0 w-full z-[60] flex items-center justify-between px-6 md:px-12 py-6 mix-blend-difference text-brand-creme"
      >
        <div className="flex items-center">
          <img src="/images/logo.webp" alt="Nazariya" className="h-6 md:h-10 object-contain filter invert" />
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-12 font-sans uppercase text-xs tracking-widest font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="relative group overflow-hidden">
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-current transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-end space-y-1.5 w-8 h-8 relative"
          aria-label="Toggle Menu"
        >
          <span className={`h-[1px] bg-brand-creme transition-all duration-500 ${isOpen ? 'w-8 rotate-45 translate-y-1' : 'w-8'}`} />
          <span className={`h-[1px] bg-brand-creme transition-all duration-500 ${isOpen ? 'opacity-0' : 'w-6'}`} />
          <span className={`h-[1px] bg-brand-creme transition-all duration-500 ${isOpen ? 'w-8 -rotate-45 -translate-y-1' : 'w-4'}`} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        ref={menuRef}
        className="fixed inset-0 w-full h-full bg-brand-mocha z-[55] translate-x-full md:hidden flex flex-col items-center justify-center"
      >
        <div className="flex flex-col items-center space-y-8">
          {navLinks.map((link, index) => (
            <a 
              key={link.name}
              ref={el => linksRef.current[index] = el}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-5xl text-brand-creme hover:italic hover:text-brand-accent transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <div className="absolute bottom-12 flex space-x-8 text-brand-creme/40 font-sans text-xs uppercase tracking-widest">
          <a href="#">Instagram</a>
          <a href="#">Pinterest</a>
        </div>
      </div>
    </>
  );
}

