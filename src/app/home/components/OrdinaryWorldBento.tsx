'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const stats = [
{ value: '68%', label: 'Businesses', sub: 'lack cohesive brand identity' },
{ value: '4.2', label: 'Avg Agencies', sub: 'months to deliver' },
{ value: '43%', label: 'Budget', sub: 'wasted on ineffective design' }];


export default function OrdinaryWorldBento() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 md:px-6 max-w-7xl mx-auto"
      id="about">
      
      {/* Section label */}
      <div className="reveal-hidden stagger-1 mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="accent-line mb-0" style={{ marginBottom: 0 }} />
          <span className="badge badge-muted">The Problem</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-aura-mist leading-tight">
          Generic design
          <br />
          <span className="text-aura-mist/40">blends into noise.</span>
        </h2>
      </div>

      {/* Bento grid: row 1 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {/* Large image card */}
        <div className="bento-card col-span-2 row-span-2 reveal-hidden stagger-1" style={{ minHeight: 320 }}>
          <div className="relative h-full min-h-[320px] overflow-hidden">
            <AppImage
              src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c"
              alt="Overwhelmed creative professional surrounded by scattered brand materials and sticky notes"
              fill
              className="object-cover img-zoom"
              style={{ filter: 'saturate(0.75)' } as React.CSSProperties} />
            
            <div
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(180deg, transparent 40%, rgba(15,23,42,0.9) 100%)'
              }} />
            
            <div className="absolute bottom-0 left-0 p-6">
              <span className="badge badge-muted mb-3">DIY Struggle</span>
              <p className="text-aura-mist font-display text-2xl font-semibold leading-tight">
                Scattered ideas.<br />No clear vision.<br />Wasted potential.
              </p>
            </div>
          </div>
        </div>

        {/* Stat cards */}
        {stats.map((stat, i) =>
        <div
          key={stat.label}
          className={`bento-card-dark p-5 flex flex-col justify-between reveal-hidden stagger-${i + 2}`}
          style={{ minHeight: 140 }}>
          
            <p className="text-aura-mist/40 text-xs font-semibold uppercase tracking-wider">
              {stat.label}
            </p>
            <div>
              <p className="stat-num text-5xl text-aura-mist">{stat.value}</p>
              <p className="text-aura-mist/40 text-xs mt-1">{stat.sub}</p>
            </div>
          </div>
        )}

        {/* Quote card */}
        <div
          className="bento-card col-span-2 p-6 reveal-hidden stagger-4"
          style={{ minHeight: 140 }}>
          
          <div className="flex items-start gap-3">
            <div className="text-aura-teal text-3xl font-display leading-none mt-1">"</div>
            <div>
              <p className="text-aura-mist/80 text-base font-light leading-relaxed italic">
                We spent months trying to DIY our brand. Templates looked cheap, agencies were slow. We needed a team that understood vision.
              </p>
              <p className="text-aura-mist/35 text-xs mt-3 font-medium uppercase tracking-wider">
                — Elena R., Founder at Vertex Labs
              </p>
            </div>
          </div>
        </div>

        {/* Gap card */}
        <div
          className="bento-card-accent col-span-2 md:col-span-1 p-6 flex flex-col justify-between reveal-hidden stagger-5"
          style={{ minHeight: 140 }}>
          
          <Icon name="ArrowTrendingUpIcon" size={28} className="text-white/70" />
          <div>
            <p className="text-white font-semibold text-lg leading-tight">
              The distance between forgettable and iconic is shorter than you think.
            </p>
          </div>
        </div>

        {/* Image card small */}
        <div
          className="bento-card col-span-2 md:col-span-1 reveal-hidden stagger-6"
          style={{ minHeight: 160 }}>
          
          <div className="relative h-full min-h-[160px] overflow-hidden">
            <AppImage
              src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634"
              alt="Cluttered desk with generic business cards and outdated marketing materials"
              fill
              className="object-cover img-zoom"
              style={{ filter: 'saturate(0.6) brightness(0.85)' } as React.CSSProperties} />
            
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(15,23,42,0.4)' }} />
            
            <div className="absolute bottom-4 left-4">
              <p className="text-aura-mist/70 text-sm font-medium">
                Late night rebranding.<br />
                <span className="text-aura-mist/40">Still not working.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}