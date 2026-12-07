import api from './api';

/**
 * Custom Design Request Service
 * Handles multipart form submissions with reference image uploads and public status lookups.
 */

/**
 * Submits a custom request with multipart/form-data
 * @param {FormData} formData
 * @returns {Promise<object>}
 */
export const submitCustomRequest = async (formData) => {
  try {
    const res = await api.post('/custom-requests', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res;
  } catch (err) {
    throw err;
  }
};

/**
 * Looks up custom request status by unique reference number
 * @param {string} referenceNumber
 * @returns {Promise<object>}
 */
export const getCustomRequestStatus = async (referenceNumber) => {
  try {
    const res = await api.get(`/custom-requests/${referenceNumber}`);
    return res.data || res;
  } catch (err) {
    throw err;
  }
};

export default {
  submitCustomRequest,
  getCustomRequestStatus,
};
