import api from './api';
import { siteConfig } from '../config/siteConfig';

/**
 * Settings Service
 * Fetches dynamic store settings from MariaDB backend (/api/cms/settings)
 */
export const getSiteSettings = async () => {
  try {
    const res = await api.get('/cms/settings');
    const data = res.data?.data || res.data || res;
    return {
      whatsappNumber: data.whatsapp_number || siteConfig.contact.whatsappNumber,
      phone: data.phone || siteConfig.contact.phone,
      email: data.email || siteConfig.contact.email,
      address: data.address || siteConfig.contact.address,
      businessHours: data.business_hours || siteConfig.contact.hours,
      announcement: data.announcement_banner || 'Handcrafted with Passion • Bespoke Tailoring & Couture • Across India & Global Shipping',
      isAcceptingOrders: true,
      siteTitle: data.site_title || siteConfig.brand.name,
      tagline: data.tagline || siteConfig.brand.tagline,
      instagram: data.instagram || siteConfig.social.instagram,
      facebook: data.facebook || siteConfig.social.facebook,
    };
  } catch (err) {
    return {
      whatsappNumber: siteConfig.contact.whatsappNumber,
      phone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      address: siteConfig.contact.address,
      businessHours: siteConfig.contact.hours,
      announcement: 'Handcrafted with Passion • Bespoke Tailoring & Couture • Across India & Global Shipping',
      isAcceptingOrders: true,
      siteTitle: siteConfig.brand.name,
      tagline: siteConfig.brand.tagline,
      instagram: siteConfig.social.instagram,
      facebook: siteConfig.social.facebook,
    };
  }
};
