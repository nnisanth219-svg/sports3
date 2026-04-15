'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-aura-slate/90 backdrop-blur-xl border-b border-white/5' :'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={32}
            text="AURA"
            onClick={() => router?.push('/home')}
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#work" className="nav-link">Work</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#studio" className="nav-link">Studio</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#start"
            className="cta-primary px-5 py-2.5 text-sm hidden md:inline-flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/80 inline-block"></span>
            Start a Project
          </a>
          <button
            className="md:hidden text-aura-mist"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d={menuOpen ? 'M3 3L19 19M19 3L3 19' : 'M3 5h16M3 11h16M3 17h16'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-aura-slate/98 backdrop-blur-xl border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {['Work', 'Services', 'Studio', 'Contact']?.map((item) => (
            <a
              key={item}
              href={`#${item?.toLowerCase()}`}
              className="nav-link text-base"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#start"
            className="cta-primary px-5 py-3 text-sm text-center mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
}