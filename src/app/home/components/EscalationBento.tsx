'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const tiers = [
{
  level: '01',
  name: 'Brand Essentials',
  desc: 'Logo, color palette, and core brand assets to establish your visual foundation.',
  tag: 'Entry Level',
  tagVariant: 'muted',
  cta: 'See Details',
  icon: 'SparklesIcon'
},
{
  level: '02',
  name: 'Full Identity',
  desc: 'Complete brand system with guidelines, templates, and comprehensive asset library.',
  tag: 'Most Popular',
  tagVariant: 'accent',
  cta: 'View Pricing',
  icon: 'SwatchIcon'
},
{
  level: '03',
  name: 'Design Partnership',
  desc: 'Ongoing creative support, art direction, and dedicated design team access.',
  tag: 'Comprehensive',
  tagVariant: 'accent',
  cta: 'Book a Call',
  icon: 'UserGroupIcon'
}];


const upcomingProjects = [
{ name: 'Fintech Rebrand', date: 'Jan 20', client: 'NovaBank', type: 'Identity' },
{ name: 'E-commerce Redesign', date: 'Jan 15', client: 'Luxe Goods', type: 'Web' },
{ name: 'Product Launch', date: 'Feb 3', client: 'Aero Tech', type: 'Campaign' }];


export default function EscalationBento() {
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
      id="roster">
      
      {/* Divider */}
      <div className="elegant-divider mb-12" />

      {/* Section label */}
      <div className="reveal-hidden stagger-1 mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="accent-line mb-0" style={{ marginBottom: 0 }} />
          <span className="badge badge-warm">Service Packages</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-aura-mist leading-tight">
          Scale your brand presence.<br />
          <span className="text-aura-mist/40">At your own pace.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-3 md:gap-4">
        {/* Tier cards */}
        {tiers.map((tier, i) =>
        <div
          key={tier.level}
          className={`bento-card p-6 flex flex-col justify-between reveal-hidden stagger-${i + 2} ${
          i === 0 ? 'md:col-span-2' : i === 1 ? 'md:col-span-2' : 'md:col-span-2'}`
          }
          style={{ minHeight: 240 }}>
          
            <div>
              <div className="flex items-start justify-between mb-4">
                <span className="font-display text-5xl font-semibold text-aura-mist/10">
                  {tier.level}
                </span>
                <span className={`badge ${tier.tagVariant === 'accent' ? 'badge-accent' : 'badge-muted'}`}>
                  {tier.tag}
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-aura-mist mb-2">
                {tier.name}
              </h3>
              <p className="text-aura-mist/55 text-sm leading-relaxed">{tier.desc}</p>
            </div>
            <a
            href="#start"
            className="cta-secondary mt-5 px-4 py-2.5 text-xs inline-flex items-center gap-2 self-start">
            
              {tier.cta}
              <Icon name="ArrowRightIcon" size={11} />
            </a>
          </div>
        )}

        {/* Image: creative workspace */}
        <div
          className="bento-card col-span-1 md:col-span-4 reveal-hidden stagger-5"
          style={{ minHeight: 280 }}>
          
          <div className="relative h-full min-h-[280px] overflow-hidden">
            <AppImage
              src="https://images.unsplash.com/photo-1497366216548-37526070297c"
              alt="Modern design studio with creative team working on brand materials"
              fill
              className="object-cover img-zoom"
              style={{ filter: 'saturate(0.75) brightness(0.9)' } as React.CSSProperties} />
            
            <div
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(15,23,42,0.2) 60%, transparent 100%)'
              }} />
            
            <div className="absolute top-6 left-6 right-6">
              <p className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
                Great design demands<br />
                <span className="text-aura-teal">clear vision.</span>
              </p>
            </div>
            <div className="absolute bottom-6 left-6">
              <a
                href="#start"
                className="cta-primary px-6 py-3 text-sm inline-flex items-center gap-2">
                
                Start Your Project
                <Icon name="ArrowRightIcon" size={14} className="text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Upcoming projects */}
        <div
          className="bento-card-dark col-span-1 md:col-span-2 p-6 reveal-hidden stagger-6"
          style={{ minHeight: 280 }}>
          
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-aura-mist font-bold text-sm uppercase tracking-widest">
              In Progress
            </h3>
            <Icon name="CalendarDaysIcon" size={15} className="text-aura-mist/40" />
          </div>
          <div className="space-y-4">
            {upcomingProjects.map((ev) =>
            <div
              key={ev.name}
              className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
              
                <div className="w-8 h-8 rounded-lg bg-aura-graphite flex items-center justify-center shrink-0 mt-0.5">
                  <Icon
                  name={ev.type === 'Identity' ? 'SwatchIcon' : ev.type === 'Web' ? 'GlobeAltIcon' : 'PaperAirplaneIcon'}
                  size={14}
                  className={ev.type === 'Identity' ? 'text-aura-teal' : 'text-aura-mist/50'} />
                
                </div>
                <div>
                  <p className="text-aura-mist text-sm font-semibold">{ev.name}</p>
                  <p className="text-aura-mist/40 text-xs mt-0.5">
                    {ev.date} · {ev.client}
                  </p>
                </div>
              </div>
            )}
          </div>
          <a
            href="#studio"
            className="cta-secondary mt-4 px-4 py-2.5 text-xs w-full flex items-center justify-center gap-2">
            
            View Studio Activity
            <Icon name="ArrowRightIcon" size={11} />
          </a>
        </div>
      </div>
    </section>);

}