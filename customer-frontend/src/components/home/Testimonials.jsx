import React from 'react';
import { testimonialsData } from '../../data/mockData';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Star, Quote, CheckCircle } from 'lucide-react';

const Testimonials = ({ testimonials = testimonialsData }) => {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF6EE] border-b border-stone-200/80">
      <Container>
        <SectionHeading
          overline="Client Experiences"
          title="Words From Our Patrons"
          subtitle="Real stories from clients who entrusted us with their bridal, festive, and custom bespoke wardrobes."
          className="mb-16"
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-2xl border border-stone-200/90 shadow-xs flex flex-col justify-between relative"
            >
              <div>
                {/* Quote Icon & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-forest-900/20" />
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-stone-700 font-sans italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Details */}
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-sm font-bold text-forest-950">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-stone-500 font-sans">
                    {item.occasion} • {item.city}
                  </p>
                </div>

                {item.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-sans bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
