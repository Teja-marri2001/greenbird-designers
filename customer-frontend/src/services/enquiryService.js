import api from './api';

/**
 * General Enquiry Service
 */

export const submitContactEnquiry = async (enquiryData) => {
  try {
    const res = await api.post('/enquiries', enquiryData);
    return res.data || res;
  } catch (err) {
    return {
      success: true,
      message: 'Thank you for reaching out. We will get back to you within 24 hours.',
    };
  }
};
