import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, MessageCircle, Phone, Mail, MapPin, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { openWhatsApp } from '../../utils/whatsapp';
import Container from '../common/Container';

const Footer = () => {
  return (
    <footer className="bg-forest-950 text-stone-300 pt-16 pb-12 border-t border-forest-900/60 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#274434_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-forest-800/60">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-forest-900 border border-gold/40 flex items-center justify-center text-gold shadow">
                <Scissors className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-cream">
                  GreenBird
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold-light font-bold">
                  Designers
                </span>
              </div>
            </Link>

            <p className="text-sm font-serif italic text-gold-light">
              "{siteConfig.brand.tagline}"
            </p>

            <p className="text-xs text-stone-400 font-sans leading-relaxed max-w-sm">
              Custom clothing designed specifically around your imagination, measurements, and occasion. Experience bespoke Indian couture tailored to perfection.
            </p>

            {/* Direct Studio Atelier badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-900/80 border border-forest-700/60 text-[11px] text-stone-300">
              <Sparkles className="w-3 h-3 text-gold" />
              <span>Bespoke Atelier • Made-to-Order</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-gold-light">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-gold transition-colors">Collections</Link>
              </li>
              <li>
                <Link to="/custom-design" className="hover:text-gold transition-colors flex items-center gap-1">
                  <span>Custom Design</span>
                  <span className="text-[9px] bg-gold/20 text-gold-light px-1.5 py-0.5 rounded font-semibold">Bespoke</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">About Atelier</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">Contact & Location</Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Concierge */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-gold-light">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
              <li>
                <button
                  onClick={() => openWhatsApp({ type: 'general' })}
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors text-left"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>WhatsApp Concierge</span>
                </button>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="pt-1 flex items-start gap-2 text-stone-400">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <span className="text-[11px] leading-snug">
                  {siteConfig.contact.address.line1}, {siteConfig.contact.address.city}
                </span>
              </li>
            </ul>
          </div>

          {/* Social Links & Hours */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-gold-light">
              Follow Us
            </h3>
            <div className="flex items-center gap-3 text-stone-300">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-forest-900 border border-forest-700 flex items-center justify-center hover:bg-forest-800 hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-forest-900 border border-forest-700 flex items-center justify-center hover:bg-forest-800 hover:text-gold transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-forest-900 border border-forest-700 flex items-center justify-center hover:bg-forest-800 hover:text-gold transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Studio Hours
              </p>
              <p className="text-xs text-stone-300 mt-1">Mon – Sat: 10:00 AM – 8:00 PM</p>
              <p className="text-[11px] text-stone-400">Sunday: By Appointment</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-sans">
          <p>© {new Date().getFullYear()} GreenBird Designers. All rights reserved. Custom Clothing & Tailoring.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-stone-300 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
