import React from 'react';
import { whyChooseBenefits } from '../../data/mockData';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Ruler, Sparkles, HeartHandshake, PhoneCall, ShieldCheck } from 'lucide-react';

const iconMap = {
  Ruler,
  Sparkles,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
};

const WhyChooseGreenBird = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#FDFBF7] border-b border-stone-200/80">
      <Container>
        <SectionHeading
          overline="Why Choose GreenBird"
          title="The Essence of True Bespoke Fashion"
          subtitle="We reject fast-fashion compromises. Here is why discerning patrons trust us for their most cherished wardrobe creations."
          className="mb-16"
        />

        {/* 5 Distinctive Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {whyChooseBenefits.map((benefit, index) => {
            const Icon = iconMap[benefit.iconName] || Sparkles;
            const isHighlighted = index === 0;

            return (
              <div
                key={benefit.title}
                className={`p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between ${
                  isHighlighted
                    ? 'bg-forest-950 text-white shadow-xl border border-gold/30'
                    : 'bg-white text-stone-800 border border-stone-200/90 shadow-xs hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isHighlighted
                          ? 'bg-forest-900 border border-gold/40 text-gold'
                          : 'bg-forest-50 border border-forest-100 text-forest-900'
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>

                    <span
                      className={`font-mono text-sm font-bold tracking-widest ${
                        isHighlighted ? 'text-gold' : 'text-stone-300'
                      }`}
                    >
                      {benefit.number}
                    </span>
                  </div>

                  <h3
                    className={`font-serif text-xl font-normal mb-1 ${
                      isHighlighted ? 'text-cream' : 'text-forest-950'
                    }`}
                  >
                    {benefit.title}
                  </h3>

                  <p
                    className={`text-xs font-serif italic mb-4 ${
                      isHighlighted ? 'text-gold-light' : 'text-[#8f6d08]'
                    }`}
                  >
                    {benefit.subtitle}
                  </p>

                  <p
                    className={`text-xs font-sans leading-relaxed ${
                      isHighlighted ? 'text-stone-300' : 'text-stone-600'
                    }`}
                  >
                    {benefit.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t text-[11px] font-sans font-medium flex items-center gap-1.5 ${
                    isHighlighted
                      ? 'border-forest-800/80 text-gold'
                      : 'border-stone-100 text-forest-900'
                  }`}
                >
                  <span>✦ Guaranteed Atelier Standard</span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Direct Promise / Guarantee */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-beige to-[#eae1d8] border border-stone-300/80 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-forest-900 shadow-xs mb-6">
                <span className="text-xl font-serif font-bold text-forest-900">GB</span>
              </div>

              <h3 className="font-serif text-xl font-normal text-forest-950 mb-1">
                Our Fitting Guarantee
              </h3>

              <p className="text-xs font-serif italic text-forest-800 mb-4">
                Confidence in every stitch
              </p>

              <p className="text-xs text-stone-700 font-sans leading-relaxed">
                If your customized outfit requires any minor alterations after delivery, our atelier provides prompt alteration assistance until your fit is 100% satisfactory.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-300/60 text-[11px] font-sans font-semibold text-forest-900">
              Customer First Guarantee
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseGreenBird;
