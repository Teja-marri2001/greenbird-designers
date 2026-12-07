import React, { useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { X, MessageCircle, Scissors, ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { openWhatsApp } from '../../utils/whatsapp';
import Button from '../common/Button';

/**
 * Mobile Navigation Drawer
 * Full-screen backdrop slide-over menu for mobile devices with smooth animations.
 */
const MobileNavigation = ({ isOpen, onClose }) => {
  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-forest-950/70 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#FDFBF7] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-slide-in">
        {/* Header inside drawer */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-forest-900/10">
            <Link to="/" onClick={onClose} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-forest-900 flex items-center justify-center text-gold">
                <Scissors className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-bold tracking-tight text-forest-950">
                  GreenBird
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gold-dark font-semibold">
                  Designers
                </span>
              </div>
            </Link>

            <button
              onClick={onClose}
              aria-label="Close Navigation"
              className="w-10 h-10 rounded-full flex items-center justify-center text-forest-900 hover:bg-forest-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 flex flex-col space-y-2">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium tracking-wide transition-all ${
                    isActive
                      ? 'bg-forest-900 text-cream font-semibold shadow-sm'
                      : 'text-forest-950 hover:bg-forest-50'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 opacity-50" />
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Action Buttons in Drawer Bottom */}
        <div className="pt-6 border-t border-forest-900/10 space-y-3">
          <div className="p-3 bg-forest-50 rounded-lg border border-forest-100 text-center mb-2">
            <p className="text-xs text-forest-800 font-serif italic">
              "You Imagine It. We Stitch It."
            </p>
          </div>

          <Button
            to="/custom-design"
            onClick={onClose}
            variant="gold"
            size="md"
            fullWidth
            icon={Sparkles}
            iconPosition="right"
          >
            Start Your Design
          </Button>

          <Button
            onClick={() => {
              onClose();
              openWhatsApp({ type: 'general' });
            }}
            variant="whatsapp"
            size="md"
            fullWidth
            icon={MessageCircle}
          >
            Chat on WhatsApp
          </Button>

          <div className="text-center pt-2 text-[11px] text-stone-500 font-sans">
            Need urgent styling advice? Call{' '}
            <a href={`tel:${siteConfig.contact.phoneRaw}`} className="text-forest-900 font-semibold underline">
              {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileNavigation;
