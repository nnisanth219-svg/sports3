'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const reelFrames = [
{
  src: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
  alt: 'Creative designer working on brand identity with sketches and color swatches'
},
{
  src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb",
  alt: 'Modern design studio with large monitors showing website mockups'
},
{
  src: "https://images.unsplash.com/photo-1542744094-3a31f272c490",
  alt: 'Team collaborating on creative project with sticky notes and wireframes'
},
{
  src: "https://images.unsplash.com/photo-1600607686527-6fb886090705",
  alt: 'Brand identity materials laid out on marble surface with business cards'
},
{
  src: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
  alt: 'Designer presenting visual concepts to clients in modern conference room'
}];


export default function ReelHero() {
  const [activeFrame, setActiveFrame] = useState(0);
  const [headlineVisible, setHeadlineVisible] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Fast cuts: 800ms each for first 4, then hold on last
    const delays = [800, 800, 800, 800, 99999];
    let i = 0;

    const advance = () => {
      if (i < reelFrames.length - 1) {
        i++;
        setActiveFrame(i);
        if (i === reelFrames.length - 1) {
          setTimeout(() => setHeadlineVisible(true), 200);
        } else {
          intervalRef.current = setTimeout(advance, delays[i]);
        }
      }
    };

    intervalRef.current = setTimeout(advance, delays[0]);
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, []);

  return (
    <section className="reel-container relative h-screen min-h-[600px]" id="about">
      {/* Reel frames */}
      {reelFrames.map((frame, idx) =>
      <div
        key={idx}
        className={`absolute inset-0 transition-opacity duration-300 ${
        idx === activeFrame ? 'opacity-100' : 'opacity-0'}`
        }
        style={{ zIndex: idx === activeFrame ? 1 : 0 }}>
        
          <AppImage
          src={frame.src}
          alt={frame.alt}
          fill
          className="object-cover"
          style={{ filter: 'saturate(0.75) contrast(1.05)' } as React.CSSProperties}
          priority={idx === 0} />
        
        </div>
      )}

      {/* Vignette overlay */}
      <div className="absolute inset-0 vignette z-10 pointer-events-none" />

      {/* Overlay gradient */}
      <div className="absolute inset-0 reel-overlay z-10 pointer-events-none" />

      {/* Side gradients */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
          'linear-gradient(90deg, rgba(15,23,42,0.6) 0%, transparent 30%, transparent 70%, rgba(15,23,42,0.6) 100%)'
        }} />
      

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-end pb-16 px-6">
        <div className="max-w-5xl w-full mx-auto">
          {/* Frame indicator */}
          <div className="flex gap-1.5 mb-6">
            {reelFrames.map((_, idx) =>
            <div
              key={idx}
              className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
              idx <= activeFrame ? 'bg-aura-teal' : 'bg-white/15'}`
              } />

            )}
          </div>

          {/* Headline */}
          <div
            className={`transition-all duration-700 ${
            headlineVisible ?
            'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
            }>
            
            <div className="accent-line mb-4" />
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-white leading-[1.05] tracking-tight mb-5">
              Design
              <br />
              <span className="text-aura-teal italic">Without Limits.</span>
            </h1>
            <p className="text-aura-mist/70 text-lg md:text-xl font-light max-w-lg mb-8 leading-relaxed">
              Aura is a creative studio crafting bold brands and digital experiences for companies ready to make their mark.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#start"
                className="cta-primary px-8 py-4 text-base inline-flex items-center gap-3">
                
                <span className="w-2 h-2 rounded-full bg-white/80 inline-block animate-pulse" />
                Start Your Project
              </a>
              <a
                href="#work"
                className="cta-secondary px-8 py-4 text-sm inline-flex items-center gap-2">
                
                View Our Work
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 2L12 7L7 12M2 7H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-20 pointer-events-none"
        style={{
          background: 'linear-gradient(0deg, var(--aura-slate) 0%, transparent 100%)'
        }} />
      
    </section>);

}