import React from 'react';
import { Sparkles, Scissors, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import Badge from '../common/Badge';

const Hero = () => {
  return (
    <section className="relative bg-[#FDFBF7] overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-stone-200/80">
      {/* Subtle gold and forest ambient glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-forest-900/5 rounded-full blur-3xl pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/5 border border-forest-900/15 text-xs text-forest-900 font-sans tracking-wide">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="font-semibold uppercase tracking-widest text-[11px] text-forest-950">
                Premium Bespoke Indian Tailoring
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-forest-950 font-normal leading-[1.15] tracking-tight">
                Your Idea.{' '}
                <span className="italic block sm:inline font-serif font-light text-forest-800">
                  Our Craft.
                </span>
              </h1>
              <p className="text-sm sm:text-base font-serif italic text-[#8f6d08] tracking-wide pt-1">
                "You Imagine It. We Stitch It."
              </p>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-stone-600 font-sans font-light leading-relaxed max-w-xl">
              We take your vision, sketches, references, and exact measurements — turning them into exquisitely stitched bridal, festive, and contemporary Indian attire made uniquely for you.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg border-y border-stone-200/80 py-4 text-left">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-forest-950">100% Custom</span>
                <span className="text-[11px] text-stone-500 font-sans">No standard sizing</span>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-forest-950">Master Karigars</span>
                <span className="text-[11px] text-stone-500 font-sans">Artisanal handwork</span>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-forest-950">Made To Order</span>
                <span className="text-[11px] text-stone-500 font-sans">Zero mass inventory</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                to="/custom-design"
                variant="primary"
                size="lg"
                icon={Sparkles}
                iconPosition="right"
                className="shadow-md"
              >
                Start Your Design
              </Button>

              <Button
                to="/collections"
                variant="secondary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
              >
                Explore Designs
              </Button>
            </div>
          </div>

          {/* Right Column: Editorial Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Editorial Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop"
                  alt="GreenBird Designers Bespoke Handcrafted Lehenga"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-black/10" />

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-gold font-mono">Artisanal Series</span>
                  <p className="font-serif text-lg font-normal text-cream">Hand-embroidered Zardozi & Raw Silk</p>
                </div>
              </div>

              {/* Floating Secondary Inset Card */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-stone-200/90 max-w-[210px] hidden sm:block">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-forest-900 flex items-center justify-center text-gold">
                    <Scissors className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-forest-900 block">
                      Direct Atelier
                    </span>
                    <span className="text-[11px] text-stone-600 font-sans">
                      Discuss directly with master tailors
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Accent Tag Top Right */}
              <div className="absolute -top-4 -right-4 bg-forest-950 text-gold-light px-3.5 py-2 rounded-lg shadow-lg border border-gold/30 text-xs font-serif italic hidden sm:block">
                "Stitched to Your Silhouette"
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
