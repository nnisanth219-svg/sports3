'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const projectResults = [
{ client: 'Vertex Labs — Rebrand', type: 'Identity', metric: '+156%', date: 'Dec 2025' },
{ client: 'Northwood App', type: 'Product Design', metric: '+89%', date: 'Nov 2025' },
{ client: 'Ember Coffee', type: 'Packaging', metric: '+203%', date: 'Oct 2025' },
{ client: 'Cipher Security', type: 'Web Platform', metric: '+124%', date: 'Sep 2025' }];


const designProcess = [
{ step: '01', focus: 'Discovery', desc: 'Deep dive into your brand', status: '2 days' },
{ step: '02', focus: 'Strategy', desc: 'Positioning & direction', status: '1 week' },
{ step: '03', focus: 'Design', desc: 'Visual systems & assets', status: '2 weeks' }];


export default function CallBento() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-hidden');
            els.forEach((el) => el.classList.add('revealed'));
            // Animate chrome bars
            const bars = entry.target.querySelectorAll<HTMLElement>('.chrome-bar-fill');
            bars.forEach((bar) => {
              const target = bar.getAttribute('data-width') || '0%';
              setTimeout(() => {bar.style.width = target;}, 300);
            });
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
      id="results">
      
      {/* Section label */}
      <div className="reveal-hidden stagger-1 mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="accent-line mb-0" style={{ marginBottom: 0 }} />
          <span className="badge badge-warm">The Solution</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-aura-mist leading-tight">
          Results speak louder<br />
          <span className="text-aura-coral">than promises.</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
        {/* Project results card — spans 3 cols */}
        <div
          className="bento-card-dark col-span-2 md:col-span-3 p-6 reveal-hidden stagger-2"
          style={{ minHeight: 320 }}
          id="services">
          
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-aura-mist font-bold text-sm uppercase tracking-widest">
              Client Results — 2025
            </h3>
            <span className="badge badge-accent">Active</span>
          </div>
          <div className="space-y-3">
            {projectResults.map((r, i) =>
            <div
              key={r.client}
              className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              
                <div>
                  <p className="text-aura-mist text-sm font-semibold">{r.client}</p>
                  <p className="text-aura-mist/40 text-xs mt-0.5">{r.date}</p>
                </div>
                <div className="text-right">
                  <p
                  className={`font-display font-semibold text-lg ${
                  r.metric.includes('+') ? 'text-aura-teal' : 'text-aura-mist'}`
                  }>
                  
                    {r.metric}
                  </p>
                  <p className="text-aura-mist/40 text-xs">{r.type}</p>
                </div>
              </div>
            )}
          </div>
          <a
            href="#work"
            className="cta-secondary mt-5 px-4 py-2.5 text-xs w-full flex items-center justify-center gap-2">
            
            View All Projects
            <Icon name="ArrowRightIcon" size={12} />
          </a>
        </div>

        {/* Design process — spans 3 cols */}
        <div
          className="bento-card col-span-2 md:col-span-3 p-6 reveal-hidden stagger-3"
          style={{ minHeight: 320 }}>
          
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-aura-mist font-bold text-sm uppercase tracking-widest">
              Our Process
            </h3>
            <Icon name="SparklesIcon" size={16} className="text-aura-mist/40" />
          </div>
          <div className="space-y-4 mb-6">
            {designProcess.map((p) =>
            <div key={p.step} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-aura-graphite flex items-center justify-center shrink-0">
                  <span className="text-aura-teal font-display font-semibold text-sm">
                    {p.step}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-aura-mist text-sm font-semibold">{p.focus}</p>
                    <p className="text-aura-mist/40 text-xs">{p.status}</p>
                  </div>
                  <div className="progress-bar">
                    <div
                    className="progress-bar-fill"
                    data-width={`${parseInt(p.step) * 33}%`}
                    style={{ width: '0%' }} />
                  
                  </div>
                  <p className="text-aura-mist/30 text-xs mt-1">{p.desc}</p>
                </div>
              </div>
            )}
          </div>
          <a
            href="#process"
            className="cta-secondary mt-2 px-4 py-2.5 text-xs w-full flex items-center justify-center gap-2">
            
            See Full Process
            <Icon name="ArrowRightIcon" size={12} />
          </a>
        </div>

        {/* Big stat */}
        <div
          className="bento-card-accent col-span-1 p-5 flex flex-col justify-between reveal-hidden stagger-4"
          style={{ minHeight: 160 }}>
          
          <Icon name="TrophyIcon" size={22} className="text-white/60" />
          <div>
            <p className="stat-num text-5xl text-white">24</p>
            <p className="text-white/70 text-xs mt-1 uppercase tracking-wider">Projects in 2025</p>
          </div>
        </div>

        {/* Rating gain */}
        <div
          className="bento-card-dark col-span-1 p-5 flex flex-col justify-between reveal-hidden stagger-5"
          style={{ minHeight: 160 }}>
          
          <Icon name="ChartBarIcon" size={22} className="text-aura-mist/40" />
          <div>
            <p className="stat-num text-5xl text-aura-mist">+143%</p>
            <p className="text-aura-mist/40 text-xs mt-1 uppercase tracking-wider">Avg engagement lift</p>
          </div>
        </div>

        {/* Image card */}
        <div
          className="bento-card col-span-2 md:col-span-4 reveal-hidden stagger-6"
          style={{ minHeight: 200 }}>
          
          <div className="relative h-full min-h-[200px] overflow-hidden">
            <AppImage
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Creative team collaborating on design project with mood boards and sketches"
              fill
              className="object-cover img-zoom"
              style={{ filter: 'saturate(0.8) contrast(1.05)' } as React.CSSProperties} />
            
            <div
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(90deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.3) 100%)'
              }} />
            
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <p className="font-display text-3xl font-semibold text-white leading-tight">
                Create together.<br />
                <span className="text-aura-teal">Grow together.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}