import React from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { brandPhilosophy } from '../data/mockData';
import { Scissors, Sparkles, Ruler, HeartHandshake, ShieldCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';
import SEO from '../components/common/SEO';

const AboutPage = () => {
  return (
    <div className="py-12 lg:py-20 bg-[#FDFBF7]">
      <SEO
        title="Our Heritage & Bespoke Tailoring Craftsmanship | About GreenBird"
        description="Learn about GreenBird Designers, our artisanal Indian tailoring heritage, pure fabric curation, and the craftsmen behind every bespoke garment."
        canonical="/about"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          'name': 'About GreenBird Designers',
          'description': 'Heritage bespoke tailoring house in India specializing in custom wedding couture, bridal lehengas, and royal bandhgalas.'
        }}
      />
      <Container>
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8f6d08] font-sans font-semibold">
            Our Atelier & Heritage
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest-950 font-normal leading-tight">
            The Craft Behind GreenBird
          </h1>
          <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
            "You Imagine It. We Stitch It." — A dedicated bespoke tailoring house rooted in traditional Indian sartorial craftsmanship and personal customization.
          </p>
        </div>

        {/* Brand Story Editorial Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-50 border border-forest-100 text-xs text-forest-900 font-sans">
              <Scissors className="w-3.5 h-3.5 text-forest-900" />
              <span>Who We Are</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-forest-950 font-normal leading-snug">
              Bespoke Clothing Designed Exclusively For Your Proportions.
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
              <p>
                GreenBird Designers was founded on a simple conviction: the most beautiful clothes are not mass-produced in thousands of identical sizes; they are created when skilled tailors listen attentively to what you desire and craft every seam around your exact body contours.
              </p>
              <p>
                From bridal lehengas woven with pure zardozi and raw silk to razor-sharp bandhgalas and flowing Indo-western silhouettes, our team collaborates directly with you to turn personal sketches and ideas into wardrobe realities.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Button to="/custom-design" variant="primary" size="md">
                Start Your Design
              </Button>
              <Button onClick={() => openWhatsApp({ type: 'consultation' })} variant="outline" size="md" icon={MessageCircle}>
                Talk to Master Stylist
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop"
                alt="GreenBird Designers Master Tailoring Process"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-serif text-lg font-normal text-cream">Every stitch is a promise of individuality.</p>
                <span className="text-xs text-gold font-mono uppercase tracking-widest">Handmade In India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Our Core Philosophy Pillars */}
        <div className="mb-24 p-8 sm:p-12 rounded-3xl bg-[#FAF6EE] border border-stone-200/90">
          <SectionHeading
            overline="Our Philosophy"
            title="The 3 Pillars of GreenBird Craft"
            subtitle="How we maintain uncompromised standards across every bespoke creation."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandPhilosophy.pillars.map((pillar, i) => (
              <div key={i} className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-xs space-y-3">
                <span className="font-mono text-xs font-bold text-gold-dark uppercase tracking-widest">
                  0{i + 1} — Pillar
                </span>
                <h3 className="font-serif text-xl text-forest-950 font-normal">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment to Quality & Fitting */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 bg-forest-950 text-white p-8 sm:p-10 rounded-2xl border border-gold/30 shadow-xl space-y-4">
            <Badge variant="gold" size="xs">Our Quality Standard</Badge>
            <h3 className="text-2xl font-serif text-cream font-normal">
              12-Point Inspection on Every Finished Garment
            </h3>
            <p className="text-xs text-stone-300 font-sans leading-relaxed">
              Before any outfit is packaged, our head master tailor verifies seam alignment, embroidery tension, lining smoothness, zipper security, and exact measurement fidelity.
            </p>
            <ul className="space-y-2 text-xs text-stone-300 font-sans pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                <span>Pure silk & certified textiles</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                <span>Reinforced French interior seams</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                <span>Complimentary alteration support</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-2xl font-serif text-forest-950">Why Patrons Trust GreenBird</h3>
            <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
              We understand that commissioning custom wedding or festive attire is an emotional investment. That is why our process emphasizes transparent communication, regular progress photos, and genuine care for the final fit.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white rounded-xl border border-stone-200">
                <h4 className="font-serif text-base text-forest-950">Direct Master Consultation</h4>
                <p className="text-xs text-stone-600 font-sans mt-1">
                  Discuss necklines, silhouettes, and fabric drapes directly with experienced artisans.
                </p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-stone-200">
                <h4 className="font-serif text-base text-forest-950">Zero Mass Waste</h4>
                <p className="text-xs text-stone-600 font-sans mt-1">
                  Every garment is stitched strictly on-demand, honoring sustainable tailoring practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutPage;
