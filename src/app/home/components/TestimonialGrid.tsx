'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  name: 'Elena Rodriguez',
  role: 'CEO at Vertex Labs',
  metric: 'Series B → C',
  quote: 'Aura took our startup brand from forgettable to unforgettable in six weeks. The new identity helped us close our Series C. Investors remembered us. That was the start.',
  photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
  photoAlt: 'Professional woman executive in modern office setting with confident expression',
  highlight: 'Revenue up 340% since rebrand.'
},
{
  name: 'Marcus Chen',
  role: 'Founder at Northwood',
  metric: 'Launch → Scale',
  quote: 'I thought I needed to wait until we were bigger to invest in design. Aura showed me that design is what gets you bigger. Their product work alone changed our conversion completely.',
  photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
  photoAlt: 'Young Asian male founder in tech office with confident professional appearance',
  highlight: 'User acquisition up 89% post-launch.'
},
{
  name: 'Sarah Okafor',
  role: 'CMO at Ember Coffee',
  metric: 'Local → National',
  quote: 'We were a local roaster with big dreams. Aura created packaging that told our story before customers even tasted the coffee. The shelf presence alone opened new retail doors.',
  photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
  photoAlt: 'Professional Black woman marketing executive with warm confident expression',
  highlight: 'Now in 400+ retail locations.'
},
{
  name: 'David Park',
  role: 'CTO at Cipher Security',
  metric: 'Stealth → Launch',
  quote: 'Building trust in security is everything. Aura translated our complex tech into a brand that enterprises understand and remember. Every sales call references the design.',
  photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
  photoAlt: 'Professional Asian male tech executive in modern office with thoughtful expression',
  highlight: 'First enterprise deal closed in 90 days.'
}];


export default function TestimonialGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-hidden');
            els.forEach((el) => el.classList.add('revealed'));
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 md:px-6 max-w-7xl mx-auto"
      id="join">
      
      {/* Divider */}
      <div className="elegant-divider mb-12" />

      {/* Section label */}
      <div className="reveal-hidden stagger-1 mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="accent-line mb-0" style={{ marginBottom: 0 }} />
          <span className="badge badge-muted">Client Stories</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-aura-mist leading-tight">
          Brands that chose<br />
          <span className="text-aura-teal">to stand out.</span>
        </h2>
      </div>

      {/* Testimonial card grid — asymmetric */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {testimonials.map((t, i) =>
        <div
          key={t.name}
          className={`testimonial-card reveal-hidden stagger-${i + 2} ${
          i === 1 ? 'md:mt-6' : i === 3 ? 'md:mt-3' : ''}`
          }>
          
            {/* Portrait */}
            <div className="relative h-52 overflow-hidden">
              <AppImage
              src={t.photo}
              alt={t.photoAlt}
              fill
              className="object-cover"
              style={{ filter: 'saturate(0.7) contrast(1.05)' } as React.CSSProperties} />
            
              <div
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(180deg, transparent 40%, rgba(15,23,42,0.95) 100%)'
              }} />
            
              {/* Metric badge */}
              {t.metric !== '—' &&
            <div className="absolute top-3 right-3">
                  <div className="badge badge-accent text-[9px]">{t.metric}</div>
                </div>
            }
              {/* Name overlay */}
              <div className="absolute bottom-3 left-4">
                <p className="text-aura-mist font-semibold text-sm">{t.name}</p>
                <p className="text-aura-mist/40 text-xs">{t.role}</p>
              </div>
            </div>

            {/* Quote */}
            <div className="p-5">
              <p className="text-aura-mist/70 text-sm leading-relaxed italic mb-4">
                "{t.quote}"
              </p>
              {/* Highlight */}
              <div className="flex items-center gap-2 py-3 border-t border-white/5">
                <div className="w-1.5 h-1.5 rounded-full bg-aura-teal shrink-0" />
                <p className="text-aura-mist/50 text-xs font-medium">{t.highlight}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA block */}
      <div
        className="bento-card-accent p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 reveal-hidden stagger-6">
        
        <div>
          <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">
            Ready to elevate your brand?
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
            Let's create something<br />
            <span className="text-white/80 font-light italic">worth remembering.</span>
          </h3>
        </div>
        <div className="flex flex-col gap-3 min-w-[220px]">
          <a
            href="#contact"
            className="bg-white text-aura-teal font-semibold text-sm px-8 py-4 rounded-xl text-center transition-all hover:bg-aura-cream hover:scale-[1.02] inline-flex items-center justify-center gap-2">
            
            <span className="w-2 h-2 rounded-full bg-aura-teal animate-pulse" />
            Start Your Project
          </a>
          <p className="text-white/40 text-xs text-center">
            No forms. No pressure. Just creativity.
          </p>
        </div>
      </div>
    </section>);

}