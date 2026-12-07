import React from 'react';
import { MessageCircle, Sparkles, Phone, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import { openWhatsApp } from '../../utils/whatsapp';
import { siteConfig } from '../../config/siteConfig';

const WhatsAppCTA = () => {
  const handleWhatsAppClick = () => {
    openWhatsApp({
      type: 'consultation',
      text: 'Hello GreenBird Designers! ✨ I have a custom design in mind and would like to consult directly with your styling team.',
    });
  };

  return (
    <section className="py-20 lg:py-24 bg-forest-950 text-white relative overflow-hidden">
      {/* Editorial Decorative Background Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Overline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900 border border-gold/40 text-xs text-gold-light font-sans tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="uppercase tracking-[0.2em] font-semibold text-[10px]">
              Direct Atelier Access
            </span>
          </div>

          {/* Headlines */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-cream font-normal leading-tight">
            Have an idea in mind? <br />
            <span className="italic text-gold-light font-serif">Let’s create it together.</span>
          </h2>

          <p className="text-sm sm:text-base text-stone-300 font-sans max-w-2xl mx-auto font-light leading-relaxed">
            Send us your reference pictures, Pinterest mood boards, or fabric queries directly on WhatsApp. Our master tailors and stylists will guide you on silhouettes, embroidery, and pricing.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={handleWhatsAppClick}
              variant="whatsapp"
              size="lg"
              icon={MessageCircle}
              className="shadow-xl px-8"
            >
              Chat With GreenBird
            </Button>

            <Button
              to="/custom-design"
              variant="gold"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="px-8"
            >
              Online Custom Form
            </Button>
          </div>

          {/* Secondary reassurance */}
          <div className="pt-6 flex items-center justify-center gap-6 text-xs text-stone-400 font-sans">
            <span>✓ No consultation fee</span>
            <span>✓ Instant replies within studio hours</span>
            <span>✓ Custom sketches provided</span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhatsAppCTA;
