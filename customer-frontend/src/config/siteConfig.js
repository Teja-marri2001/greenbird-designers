/**
 * Site Configuration
 * Centralized configuration for brand details, contact information, social links,
 * and default communication channels.
 * 
 * Note: These values can be overridden dynamically when settings are fetched
 * from the backend settings service in Phase 3.
 */

export const siteConfig = {
  brand: {
    name: 'GreenBird Designers',
    tagline: 'You Imagine It. We Stitch It.',
    taglineSub: 'Custom Clothing. Made Specifically for You.',
    description: 'GreenBird Designers transforms your unique ideas, sketches, and measurements into meticulously stitched, bespoke Indian & contemporary attire.',
    established: '2024',
  },
  contact: {
    phone: '+91 98765 43210',
    phoneRaw: '+919876543210',
    email: 'concierge@greenbirddesigners.com',
    whatsappNumber: '919876543210', // Can be updated via settingsService
    address: {
      line1: 'GreenBird Design Studio & Atelier',
      line2: '14/B, Heritage Fashion Enclave, Road No. 36',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033',
      country: 'India',
    },
    businessHours: [
      { days: 'Monday – Saturday', hours: '10:00 AM – 8:00 PM' },
      { days: 'Sunday', hours: '11:00 AM – 6:00 PM (By Appointment)' },
    ],
  },
  socials: {
    instagram: 'https://instagram.com/greenbirddesigners',
    facebook: 'https://facebook.com/greenbirddesigners',
    pinterest: 'https://pinterest.com/greenbirddesigners',
    youtube: 'https://youtube.com/@greenbirddesigners',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'Collections', path: '/collections' },
    { label: "Women's", path: '/collections/womens' },
    { label: "Men's", path: '/collections/mens' },
    { label: 'Custom Design', path: '/custom-design' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
};

export default siteConfig;
