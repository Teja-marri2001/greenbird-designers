import React, { useState, useEffect } from 'react';
import adminSettingsService from '../services/adminSettingsService';
import {
  SlidersHorizontal,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Check,
  X,
  Save,
  RefreshCw,
  Globe,
  Share2,
  FileText,
  Image as ImageIcon
} from 'lucide-react';

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [error, setError] = useState(null);

  // Settings state
  const [settings, setSettings] = useState({
    site_title: 'GreenBird Designers',
    tagline: 'You Imagine It. We Stitch It.',
    whatsapp_number: '+919876543210',
    phone: '+919876543210',
    email: 'contact@greenbird.in',
    address: 'GreenBird Designers Atelier, Commercial Street, Bangalore, Karnataka 560001',
    business_hours: 'Mon - Sat: 10:30 AM - 8:30 PM (Sunday by Appointment)',
    announcement_banner: 'Handcrafted with Passion • Bespoke Tailoring & Couture • Across India & Global Shipping',
    instagram: 'https://instagram.com/greenbird_designers',
    facebook: 'https://facebook.com/greenbird.designers',
  });

  // CMS Sections state
  const [heroCms, setHeroCms] = useState({
    title: 'Bespoke Indian Couture & Tailoring',
    subtitle: 'Handcrafted silhouettes tailored to your exact measurements with pure fabrics and heirloom zardozi embroidery.',
    image_url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1920&q=80',
    content: ''
  });

  const [aboutCms, setAboutCms] = useState({
    title: 'The GreenBird Atelier Story',
    subtitle: 'Where master craftsmanship meets bespoke contemporary aesthetics.',
    content: 'GreenBird Designers was founded on a singular conviction: that clothing should be as unique and personal as the individual wearing it. Our master cutters and generational artisans preserve authentic Indian handcrafting techniques.'
  });

  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  // Fetch all settings and CMS sections
  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [settingsRes, cmsRes] = await Promise.all([
        adminSettingsService.getSettings(),
        adminSettingsService.getCmsSections()
      ]);

      if (settingsRes && settingsRes.success && settingsRes.data?.settings) {
        setSettings(prev => ({
          ...prev,
          ...settingsRes.data.settings
        }));
      }

      if (cmsRes && cmsRes.success && cmsRes.data?.sections) {
        const secs = cmsRes.data.sections;
        if (secs.homepage_hero) {
          setHeroCms({
            title: secs.homepage_hero.title || '',
            subtitle: secs.homepage_hero.subtitle || '',
            image_url: secs.homepage_hero.image_url || '',
            content: secs.homepage_hero.content || ''
          });
        }
        if (secs.about_content) {
          setAboutCms({
            title: secs.about_content.title || '',
            subtitle: secs.about_content.subtitle || '',
            content: secs.about_content.content || ''
          });
        }
      }
    } catch (err) {
      console.error('Error fetching settings:', err);
      setError(err.message || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Save General Settings
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await adminSettingsService.updateSettings(settings);
      if (res && res.success) {
        showNotification('Store settings and contact details updated successfully.');
      }
    } catch (err) {
      alert(err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  // Save CMS Hero Section
  const handleSaveHeroCms = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await adminSettingsService.updateCmsSection('homepage_hero', heroCms);
      if (res && res.success) {
        showNotification('Homepage Hero CMS section updated successfully.');
      }
    } catch (err) {
      alert(err.message || 'Failed to save hero CMS');
    } finally {
      setSaving(false);
    }
  };

  // Save CMS About Section
  const handleSaveAboutCms = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await adminSettingsService.updateCmsSection('about_content', aboutCms);
      if (res && res.success) {
        showNotification('About Us narrative updated successfully.');
      }
    } catch (err) {
      alert(err.message || 'Failed to save about CMS');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#15372B] via-[#10271F] to-[#15372B] p-6 rounded-3xl border border-[#10271F]/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#C5A04A] text-xs font-mono uppercase tracking-widest font-semibold">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Module 4 • CMS & Configurations</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-serif">Storefront CMS & Settings</h1>
          <p className="text-xs text-[#DCE6DD]/80 mt-0.5">
            Manage WhatsApp concierge number, studio hours, hero banners, and brand narrative
          </p>
        </div>

        <button
          onClick={fetchAllData}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-[#C5A04A]" />
          <span>Reload Settings</span>
        </button>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="bg-white border border-[#C5A04A] text-[#15372B] px-4 py-3 rounded-2xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Check className="w-4 h-4 text-[#C5A04A]" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)}>
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
          </button>
        </div>
      )}

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#DCE6DD] pb-2">
        <button
          onClick={() => setActiveTab('general')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'general'
              ? 'bg-[#15372B] text-white shadow-xs'
              : 'bg-white text-[#15372B] hover:bg-[#F8F6F0] border border-[#DCE6DD]'
          }`}
        >
          <Phone className="w-4 h-4" />
          <span>Contact & WhatsApp Concierge</span>
        </button>

        <button
          onClick={() => setActiveTab('hero')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'hero'
              ? 'bg-[#15372B] text-white shadow-xs'
              : 'bg-white text-[#15372B] hover:bg-[#F8F6F0] border border-[#DCE6DD]'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Homepage Hero & Announcement</span>
        </button>

        <button
          onClick={() => setActiveTab('about')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'about'
              ? 'bg-[#15372B] text-white shadow-xs'
              : 'bg-white text-[#15372B] hover:bg-[#F8F6F0] border border-[#DCE6DD]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Atelier Heritage & About Story</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center space-y-3 bg-white rounded-3xl border border-[#DCE6DD]">
          <RefreshCw className="w-6 h-6 mx-auto text-[#15372B] animate-spin" />
          <p className="text-xs text-[#15372B] font-medium">Loading settings from database...</p>
        </div>
      ) : (
        <>
          {/* TAB 1: General & Contact Settings */}
          {activeTab === 'general' && (
            <form onSubmit={handleSaveSettings} className="bg-white border border-[#DCE6DD] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs text-xs animate-fadeIn">
              <div>
                <h2 className="text-base font-bold text-[#15372B] font-serif">Studio Contact & Concierge Details</h2>
                <p className="text-xs text-gray-500">
                  These details directly power customer-facing WhatsApp buttons, footer contact, and navigation
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Brand Title */}
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Atelier Brand Name</label>
                  <input
                    type="text"
                    value={settings.site_title}
                    onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {/* Tagline */}
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Brand Tagline</label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {/* WhatsApp Number (CRITICAL) */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[#15372B] font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>WhatsApp Concierge Number (with Country Code) *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsapp_number}
                    onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                    placeholder="+919876543210"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] font-mono px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                  <p className="text-[10px] text-gray-500">
                    All customer "Chat on WhatsApp" links on product cards and concierge buttons use this number.
                  </p>
                </div>

                {/* Studio Phone */}
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Studio Phone</label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {/* Studio Email */}
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Official Contact Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {/* Studio Hours */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-gray-700 font-semibold">Visiting & Consultation Hours</label>
                  <input
                    type="text"
                    value={settings.business_hours}
                    onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {/* Studio Physical Address */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-gray-700 font-semibold">Physical Atelier Address</label>
                  <textarea
                    rows={2}
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {/* Social Links */}
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Instagram URL</label>
                  <input
                    type="url"
                    value={settings.instagram}
                    onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Facebook URL</label>
                  <input
                    type="url"
                    value={settings.facebook}
                    onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE6DD] flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold shadow-md transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save General Settings'}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: Homepage Hero & Banner CMS */}
          {activeTab === 'hero' && (
            <form onSubmit={handleSaveHeroCms} className="bg-white border border-[#DCE6DD] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs text-xs animate-fadeIn">
              <div>
                <h2 className="text-base font-bold text-[#15372B] font-serif">Homepage Hero & Announcement Banners</h2>
                <p className="text-xs text-gray-500">
                  Update headline text, photography, and the top announcement bar
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Main Hero Headline</label>
                  <input
                    type="text"
                    value={heroCms.title}
                    onChange={(e) => setHeroCms({ ...heroCms, title: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Hero Subtitle / Supporting Paragraph</label>
                  <textarea
                    rows={2}
                    value={heroCms.subtitle}
                    onChange={(e) => setHeroCms({ ...heroCms, subtitle: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Hero Background Photography URL</label>
                  <input
                    type="url"
                    value={heroCms.image_url}
                    onChange={(e) => setHeroCms({ ...heroCms, image_url: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                {heroCms.image_url && (
                  <div className="p-3 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] overflow-hidden">
                    <p className="text-gray-500 text-[10px] uppercase font-mono mb-2">Preview Image</p>
                    <img
                      src={heroCms.image_url}
                      alt="Hero Preview"
                      className="w-full h-40 object-cover rounded-xl border border-[#DCE6DD]"
                    />
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#DCE6DD] flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold shadow-md transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save Hero Section'}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: Atelier Heritage & About CMS */}
          {activeTab === 'about' && (
            <form onSubmit={handleSaveAboutCms} className="bg-white border border-[#DCE6DD] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs text-xs animate-fadeIn">
              <div>
                <h2 className="text-base font-bold text-[#15372B] font-serif">Atelier Heritage & Craftsmanship Story</h2>
                <p className="text-xs text-gray-500">
                  Craft the story of GreenBird Designers on the About page
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">About Section Headline</label>
                  <input
                    type="text"
                    value={aboutCms.title}
                    onChange={(e) => setAboutCms({ ...aboutCms, title: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Philosophy Subheading</label>
                  <input
                    type="text"
                    value={aboutCms.subtitle}
                    onChange={(e) => setAboutCms({ ...aboutCms, subtitle: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Atelier Narrative & Heritage Text</label>
                  <textarea
                    rows={6}
                    value={aboutCms.content}
                    onChange={(e) => setAboutCms({ ...aboutCms, content: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] p-3 rounded-xl focus:outline-none focus:border-[#C5A04A] focus:bg-white leading-relaxed"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE6DD] flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold shadow-md transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save About Narrative'}</span>
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
};

export default SettingsPage;

