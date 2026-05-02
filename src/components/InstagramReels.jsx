import React from 'react';

const REEL_IDS = [
  'DVaSdNxCQMS',
  'DN-i4yCCYGE',
  'C7j5b0hPXWJ',
  'C_Fq5hTtB4a',
  'DQRFRrbDL1L',
  'DOfkBQaE6bk',
  'DQyU_6mEzTj',
  'DVQqFNwCf6R',
  'DXuKN9-CVwf',
  'DD0FUNFzID5',
  'DG5hzuUoi7i'
];

export default function InstagramReels() {
  return (
    <section className="w-full py-24 bg-brand-creme text-brand-mocha overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-16 mb-12 flex justify-between items-end">
        <div>
          <span className="block font-sans uppercase text-xs tracking-widest text-brand-accent font-medium mb-4">
            Social
          </span>
          <h2 className="font-serif text-4xl md:text-5xl">
            The Atelier in <span className="italic font-light">Motion</span>
          </h2>
        </div>
        <a 
          href="https://www.instagram.com/nazariya.by.nikita" 
          target="_blank" 
          rel="noreferrer"
          className="hidden md:block font-sans text-xs uppercase tracking-widest font-medium border-b border-brand-mocha pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors"
        >
          Follow Us
        </a>
      </div>

      {/* Horizontal Carousel */}
      <div className="w-full pl-4 md:pl-8 lg:pl-16 pr-4 overflow-x-auto snap-x snap-mandatory flex gap-6 pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {REEL_IDS.map((id, index) => (
          <div key={id} className="snap-start shrink-0 w-[300px] h-[550px] bg-white border border-brand-mocha/10 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
            <iframe 
              src={`https://www.instagram.com/reel/${id}/embed`}
              width="300"
              height="550"
              frameBorder="0"
              scrolling="no"
              allowTransparency="true"
              loading="lazy"
              title={`Instagram Reel ${index + 1}`}
              className="w-full h-full"
            ></iframe>
          </div>
        ))}
      </div>
    </section>
  );
}
