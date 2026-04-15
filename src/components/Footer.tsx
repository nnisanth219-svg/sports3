import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/5 py-8 px-6 bg-aura-slate">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Logo */}
        <AppLogo size={28} text="AURA" />

        {/* Links */}
        <nav className="flex items-center gap-6 text-[13px] font-medium text-aura-mist/50">
          <a href="#work" className="hover:text-aura-mist transition-colors">Work</a>
          <a href="#services" className="hover:text-aura-mist transition-colors">Services</a>
          <a href="#studio" className="hover:text-aura-mist transition-colors">Studio</a>
          <a href="#" className="hover:text-aura-mist transition-colors">Privacy</a>
          <a href="#" className="hover:text-aura-mist transition-colors">Terms</a>
        </nav>

        {/* Copyright */}
        <p className="text-[12px] text-aura-mist/30 font-medium">
          © {year} Aura Creative Studio
        </p>
      </div>
    </footer>
  );
}