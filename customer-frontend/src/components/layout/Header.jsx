import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Scissors, Sparkles, Phone } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { openWhatsApp } from '../../utils/whatsapp';
import Container from '../common/Container';
import Button from '../common/Button';
import MobileNavigation from './MobileNavigation';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-forest-950 text-stone-300 text-[11px] sm:text-xs py-1.5 px-4 tracking-wider border-b border-forest-800/40">
        <Container className="flex items-center justify-between">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span>Handcrafted with Passion • Bespoke Tailoring & Made-to-Measure Couture</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-stone-300">
            <span className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone className="w-3 h-3 text-gold" />
              <a href={`tel:${siteConfig.contact.phoneRaw}`}>{siteConfig.contact.phone}</a>
            </span>
          </div>
        </Container>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-sm border-b border-forest-900/10 py-3'
            : 'bg-[#FDFBF7] border-b border-stone-200/80 py-4 sm:py-5'
        }`}
      >
        <Container className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-forest-900 flex items-center justify-center text-gold shadow-md group-hover:scale-105 transition-transform duration-300">
              <Scissors className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-forest-950 leading-none group-hover:text-forest-800 transition-colors">
                GreenBird
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#8f6d08] font-bold mt-0.5">
                Designers
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium tracking-wide transition-colors rounded-md relative ${
                    isActive
                      ? 'text-forest-900 font-semibold after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-[2px] after:bg-gold'
                      : 'text-stone-700 hover:text-forest-900 hover:bg-forest-50/50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => openWhatsApp({ type: 'general' })}
              aria-label="Chat with stylist on WhatsApp"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-forest-900 hover:text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100/70 border border-emerald-200/60 rounded-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </button>

            <Button
              to="/custom-design"
              variant="primary"
              size="sm"
              icon={Sparkles}
              iconPosition="right"
            >
              Start Your Design
            </Button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => openWhatsApp({ type: 'general' })}
              aria-label="Chat with stylist on WhatsApp"
              className="p-2 text-emerald-700 bg-emerald-50 rounded-md border border-emerald-200"
            >
              <MessageCircle className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2 text-forest-950 hover:bg-forest-50 rounded-md transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};

export default Header;
