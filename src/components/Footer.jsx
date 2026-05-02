import React, { useState } from 'react';
import { cn } from '../utils';
import Magnetic from './Magnetic';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const [isFocused, setIsFocused] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <footer className="w-full bg-white pt-12 pb-8 px-4 md:px-8 lg:px-16 text-brand-mocha" id="inquire">
      <div className="max-w-[1400px] mx-auto flex flex-col">
        
        {/* Middle: Doormat Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 pb-16">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-6 md:pr-12">
            <h3 className="font-serif text-2xl font-medium tracking-wide">Nazariya by Nikita</h3>
            <p className="font-sans text-brand-mocha/60 text-sm leading-relaxed font-light">
              Redefining traditional Indian wear. Blending the rich, handwoven heritage of Odia textiles with contemporary, modern silhouettes.
            </p>
          </div>

          {/* Explore Col */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans uppercase text-xs tracking-widest font-medium text-brand-mocha/50 mb-2">Explore</h4>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">The Bridal Edit</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Sambalpuri Elegance</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Modern Fusion</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">The Craft</a>
          </div>

          {/* Assistance Col */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans uppercase text-xs tracking-widest font-medium text-brand-mocha/50 mb-2">Assistance</h4>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Customer Care</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Bespoke Appointments</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Shipping & Returns</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Store Locator</a>
          </div>

          {/* Legal Col */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans uppercase text-xs tracking-widest font-medium text-brand-mocha/50 mb-2">Legal</h4>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Terms of Service</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Sustainability</a>
            <a href="#" className="font-sans text-sm text-brand-mocha hover:text-brand-accent transition-colors">Accessibility</a>
          </div>

        </div>

        {/* Bottom: Copyright & Socials */}
        <div className="mt-8 pt-8 border-t border-brand-mocha/10 w-full flex flex-col-reverse md:flex-row justify-between items-center text-xs tracking-widest font-sans font-light uppercase text-brand-mocha/50 gap-6">
          <span>&copy; {new Date().getFullYear()} Nazariya by Nikita. All Rights Reserved.</span>
          
          <div className="flex gap-6">
            <a href="#" className="text-brand-mocha hover:text-brand-accent transition-colors">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-brand-mocha hover:text-brand-accent transition-colors">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-brand-mocha hover:text-brand-accent transition-colors">
              <Twitter size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
