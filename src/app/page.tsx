'use client';

import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import StatisticsSection from '@/components/landing/statistics-section';
import ProcessSection from '@/components/landing/process-section';
import StorySection from '@/components/landing/story-section';
import ComparisonSection from '@/components/landing/comparison-section';
import ValuePropositionsSection from '@/components/landing/value-propositions-section';
import Footer from '@/components/landing/footer';
import CtaSection from '@/components/landing/cta-section';
import TrustedBySection from '@/components/landing/trusted-by-section';
import EliminateFeesSection from '@/components/landing/eliminate-fees-section';
import SameDayFundingSection from '@/components/landing/same-day-funding-section';
import FreeHardwareSection from '@/components/landing/free-hardware-section';
import AnimatedSection from '@/components/animated-section';
import IndustriesSection from '@/components/landing/industries-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <HeroSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <StatisticsSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <IndustriesSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <ProcessSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <StorySection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <ValuePropositionsSection />
          </div>
        </AnimatedSection>
        {/* <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <CtaSection />
          </div>
        </AnimatedSection> */}
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <ComparisonSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <TrustedBySection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <EliminateFeesSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <SameDayFundingSection />
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="px-4 md:px-6 lg:px-8">
            <FreeHardwareSection />
          </div>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}
