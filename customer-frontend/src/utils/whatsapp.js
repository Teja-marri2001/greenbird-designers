import { siteConfig } from '../config/siteConfig';

/**
 * Generates an official WhatsApp click-to-chat URL with pre-filled message templates.
 * 
 * @param {Object} options
 * @param {string} [options.number] - Override phone number (digits only with country code)
 * @param {string} [options.text] - Custom message to pre-fill
 * @param {string} [options.type] - Preset template type ('custom_design' | 'design_enquiry' | 'general' | 'consultation')
 * @param {Object} [options.data] - Additional data for the preset template
 * @returns {string} Fully encoded WhatsApp URL
 */
export const getWhatsAppUrl = ({
  number = siteConfig.contact.whatsappNumber,
  text = '',
  type = 'general',
  data = {},
} = {}) => {
  // Clean phone number (strip spaces, +, -, parentheses)
  const cleanNumber = String(number).replace(/[^0-9]/g, '');

  let message = text;

  if (!message) {
    switch (type) {
      case 'custom_request_submitted':
        message = `Hello GreenBird Designers,\n\nI have submitted a custom design request.\n\nRequest Reference:\n${data.referenceNumber || data.reference_number || 'GBD-REF'}\n\nI would like to discuss my requirements.`;
        break;

      case 'custom_design':
        message = `Hello GreenBird Designers! ✨\n\nI have a custom clothing requirement in mind and would like to discuss it with your master tailor.\n\n` +
          (data.occasion ? `• Occasion: ${data.occasion}\n` : '') +
          (data.fabric ? `• Fabric Preference: ${data.fabric}\n` : '') +
          (data.budget ? `• Estimated Budget: ${data.budget}\n` : '') +
          `Please let me know how we can proceed.`;
        break;

      case 'design_enquiry':
        message = `Hello GreenBird Designers! ✨\n\nI am interested in customizing/stitching the design:\n` +
          `"${data.title || 'Featured Design'}" (Code: ${data.code || 'GB-DESIGN'})\n\n` +
          `Could you please share details regarding fabric options, customization, and timeline?`;
        break;

      case 'consultation':
        message = `Hello GreenBird Designers! ✨\n\nI would like to book a bespoke tailoring / style consultation with your design team.`;
        break;

      case 'general':
      default:
        message = `Hello GreenBird Designers! ✨\n\nI visited your website and would like to learn more about your custom stitching and tailoring services.`;
        break;
    }
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Opens WhatsApp chat in a new browser tab/window safely.
 */
export const openWhatsApp = (options = {}) => {
  const url = getWhatsAppUrl(options);
  window.open(url, '_blank', 'noopener,noreferrer');
};
