import React, { useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { siteConfig } from '../config/siteConfig';
import { openWhatsApp } from '../utils/whatsapp';
import { submitContactEnquiry } from '../services/enquiryService';
import SEO from '../components/common/SEO';
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Custom Tailoring Inquiry',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await submitContactEnquiry(formData);
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="py-12 lg:py-20 bg-[#FDFBF7]">
      <SEO
        title="Contact Our Atelier & Tailoring Consultation | GreenBird Designers"
        description="Get in touch with GreenBird Designers for bespoke tailoring appointments, fabric consultations, and order status updates in India."
        canonical="/contact"
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          'name': 'Contact GreenBird Designers Atelier',
          'description': 'Direct studio contact, WhatsApp consultation, and custom tailoring inquiries for GreenBird Designers.'
        }}
      />
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8f6d08] font-sans font-semibold">
            Connect With Our Atelier
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest-950 font-normal leading-tight">
            Visit Our Studio or Chat Online
          </h1>
          <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
            Whether you wish to schedule an in-person measurement fitting or discuss an upcoming wedding ensemble from afar, our concierge is ready to assist you.
          </p>
        </div>

        {/* Main Grid: Contact Info + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Studio Details & Direct Concierge */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick WhatsApp Banner */}
            <div className="p-6 rounded-2xl bg-forest-950 text-white border border-gold/30 shadow-lg space-y-4">
              <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest">
                <MessageCircle className="w-4 h-4" />
                <span>Instant Tailor Chat</span>
              </div>
              <h3 className="font-serif text-xl text-cream font-normal">
                Direct WhatsApp Concierge
              </h3>
              <p className="text-xs text-stone-300 font-sans leading-relaxed">
                Connect instantly with our master stylist. Average response time: under 15 minutes during studio hours.
              </p>
              <Button
                onClick={() => openWhatsApp({ type: 'general' })}
                variant="whatsapp"
                size="md"
                fullWidth
                icon={MessageCircle}
              >
                Chat on WhatsApp Now
              </Button>
            </div>

            {/* Studio Address & Details */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200/90 shadow-xs space-y-6">
              <h3 className="font-serif text-xl text-forest-950">Atelier Information</h3>

              <div className="space-y-4 text-xs sm:text-sm font-sans">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-forest-900 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-forest-950 block">Studio Address:</span>
                    <p className="text-stone-600 leading-relaxed mt-0.5">
                      {siteConfig.contact.address.line1}<br />
                      {siteConfig.contact.address.line2}<br />
                      {siteConfig.contact.address.city}, {siteConfig.contact.address.state} — {siteConfig.contact.address.pincode}<br />
                      {siteConfig.contact.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-stone-100">
                  <Phone className="w-4 h-4 text-forest-900 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-forest-950 block">Phone Support:</span>
                    <a href={`tel:${siteConfig.contact.phoneRaw}`} className="text-stone-600 hover:text-forest-900 underline mt-0.5 block">
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-stone-100">
                  <Mail className="w-4 h-4 text-forest-900 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-forest-950 block">Email Inquiries:</span>
                    <a href={`mailto:${siteConfig.contact.email}`} className="text-stone-600 hover:text-forest-900 underline mt-0.5 block">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-stone-100">
                  <Clock className="w-4 h-4 text-forest-900 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-forest-950 block">Operating Hours:</span>
                    <ul className="text-stone-600 text-xs mt-1 space-y-1">
                      {siteConfig.contact.businessHours.map((h, i) => (
                        <li key={i}>{h.days}: {h.hours}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-stone-100">
                <span className="text-xs font-semibold text-forest-950 uppercase tracking-wider block mb-3">
                  Follow Our Craft
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center hover:bg-forest-900 hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center hover:bg-forest-900 hover:text-white transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center hover:bg-forest-900 hover:text-white transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-stone-200/90 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl text-forest-950">Thank You For Reaching Out</h3>
                <p className="text-stone-600 text-xs sm:text-sm font-sans max-w-md mx-auto leading-relaxed">
                  We have received your message. A dedicated stylist from GreenBird Designers will connect with you shortly.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="secondary" size="sm">
                  Send Another Note
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl text-forest-950">Send Us A Message</h3>
                  <p className="text-xs text-stone-600 font-sans mt-1">
                    Fill out the form below and we will get back to you promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-sans font-semibold text-stone-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Priyadarshini Rao"
                      className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-sm focus:ring-1 focus:ring-forest-900 focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-sans font-semibold text-stone-700 mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-sm focus:ring-1 focus:ring-forest-900 focus:border-forest-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-sans font-semibold text-stone-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-sm focus:ring-1 focus:ring-forest-900 focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-sans font-semibold text-stone-700 mb-1">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-sm focus:ring-1 focus:ring-forest-900 focus:border-forest-900 bg-white"
                    >
                      <option value="General Custom Tailoring Inquiry">General Custom Tailoring Inquiry</option>
                      <option value="Bridal / Wedding Order Consultation">Bridal / Wedding Order Consultation</option>
                      <option value="Studio Appointment Booking">Studio Appointment Booking</option>
                      <option value="International Shipping / Measurement Query">International Shipping / Measurement Query</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-stone-700 mb-1">
                    Your Message / Requirement *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can our tailoring team assist you today?"
                    className="w-full px-3.5 py-2.5 text-xs font-sans border border-stone-300 rounded-sm focus:ring-1 focus:ring-forest-900 focus:border-forest-900"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={loading}
                  icon={Send}
                  iconPosition="right"
                  className="w-full sm:w-auto px-8"
                >
                  {loading ? 'Sending Message...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Location Preview */}
        <div className="mt-16 rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm bg-stone-100 p-2">
          <div className="w-full h-72 sm:h-80 rounded-xl bg-forest-950/5 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden border border-dashed border-stone-300">
            <div className="w-12 h-12 rounded-full bg-forest-900 text-gold flex items-center justify-center shadow-md mb-3">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-lg text-forest-950 font-normal">GreenBird Design Studio & Atelier</h4>
            <p className="text-xs text-stone-600 font-sans max-w-sm mt-1">
              {siteConfig.contact.address.line1}, {siteConfig.contact.address.line2}, {siteConfig.contact.address.city}
            </p>
            <div className="mt-4">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  siteConfig.contact.address.line1 + ' ' + siteConfig.contact.address.city
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-forest-950 hover:bg-forest-900 hover:text-white rounded-sm text-xs font-semibold shadow-xs border border-stone-300 transition-colors"
              >
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactPage;
