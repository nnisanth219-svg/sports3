import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReelHero from './components/ReelHero';
import OrdinaryWorldBento from './components/OrdinaryWorldBento';
import CallBento from './components/CallBento';
import EscalationBento from './components/EscalationBento';
import TestimonialGrid from './components/TestimonialGrid';
import FloatingCTA from './components/FloatingCTA';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-aura-slate overflow-x-hidden">
      <Header />
      <ReelHero />
      <OrdinaryWorldBento />
      <CallBento />
      <EscalationBento />
      <TestimonialGrid />
      <Footer />
      <FloatingCTA />
    </main>
  );
}