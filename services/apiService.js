import axios from 'axios';
import { API_BASE_URL, API_GENERATE_ENDPOINT } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Generates clipart for a specific style.
 * @param {string} imageBase64 - The base64 encoded image or URI.
 * @param {string} style - The style identifier.
 */
export const generateStyle = async (imageBase64, style) => {
  const fullUrl = `${API_BASE_URL}${API_GENERATE_ENDPOINT}`;
  console.log(`[API REQUEST] POST ${fullUrl} for style: ${style}`);

  try {
    const response = await api.post(API_GENERATE_ENDPOINT, {
      image: imageBase64,
      style: style,
    });

    console.log(`[API SUCCESS] ${style} generated successfully`);
    return response.data;
  } catch (error) {
    if (error.response) {
      // The request was made and the server responded with a status code
      console.error(`[API ERROR] ${style}: Server responded with ${error.response.status}`, error.response.data);
    } else if (error.request) {
      // The request was made but no response was received
      console.error(`[API ERROR] ${style}: Network Error. No response from ${fullUrl}. Check if your PC and Phone are on the same Wi-Fi.`);
    } else {
      console.error(`[API ERROR] ${style}:`, error.message);
    }
    throw error;
  }
};

/**
 * Pings the backend to verify connectivity.
 */
export const pingBackend = async () => {
  const fullUrl = `${API_BASE_URL}/ping`;
  try {
    const response = await api.get('/ping');
    console.log(`[API PING] ${fullUrl} SUCCESS:`, response.data);
    return true;
  } catch (error) {
    console.error(`[API PING] ${fullUrl} FAILED:`, error.message);
    return false;
  }
};
