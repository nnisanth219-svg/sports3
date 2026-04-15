'use client';
import React, { useEffect, useState } from 'react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after 2nd scroll fold (~120vh)
      const threshold = window.innerHeight * 1.2;
      setVisible(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="#start"
      className={`floating-cta ${visible ? 'visible' : ''}`}
      aria-label="Start your design project with Aura"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-white/80 inline-block" />
      Start Your Project
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path
          d="M3 7H11M11 7L8 4M11 7L8 10"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}