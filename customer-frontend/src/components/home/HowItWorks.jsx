import React from 'react';
import { howItWorksSteps } from '../../data/mockData';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { MessageSquareShare, Palette, Scissors, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const iconMap = {
  MessageSquareShare,
  Palette,
  Scissors,
  CheckCircle2,
  Sparkles,
};

const HowItWorks = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF6EE] border-b border-stone-200/80 relative overflow-hidden">
      <Container>
        <SectionHeading
          overline="The Atelier Process"
          title="How It Works"
          subtitle="From your first thought to the final stitch — an effortless, transparent tailoring journey designed around your comfort."
          className="mb-16"
        />

        {/* 5-Step Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-6 relative">
          {howItWorksSteps.map((step, idx) => {
            const Icon = iconMap[step.iconName] || Sparkles;
            return (
              <div
                key={step.step}
                className="bg-white/90 backdrop-blur-xs p-6 rounded-xl border border-stone-200/90 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 relative group"
              >
                {/* Step Number & Icon Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-bold text-forest-900/30 group-hover:text-forest-900/80 transition-colors">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-forest-50 border border-forest-100 flex items-center justify-center text-forest-900 group-hover:bg-forest-900 group-hover:text-gold transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-lg font-normal text-forest-950 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-stone-600 font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Subtle bottom indicator */}
                <div className="mt-6 pt-3 border-t border-stone-100 flex items-center text-[10px] text-stone-400 uppercase tracking-widest font-mono">
                  <span>Step {idx + 1} of 5</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Button to="/custom-design" variant="primary" size="md" icon={ArrowRight} iconPosition="right">
            Ready to Begin? Share Your Idea
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;
