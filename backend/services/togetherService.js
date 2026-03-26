const axios = require('axios');

const TOGETHER_API_KEY = process.env.TOGETHER_API_KEY;
const API_URL = 'https://api.together.xyz/v1/images/generations';
const MODEL_ID = 'black-forest-labs/FLUX.1-schnell';

/**
 * Generates an image using Together AI API.
 * @param {string} prompt - The AI prompt.
 * @returns {Promise<string>} - Generated image URL.
 */
const generateImage = async (prompt) => {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: MODEL_ID,
        prompt: prompt,
        width: 512,
        height: 512,
      },
      {
        headers: {
          Authorization: `Bearer ${TOGETHER_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data && response.data.data && response.data.data[0]) {
      return response.data.data[0].url;
    } else {
      throw new Error('Invalid response format from Together AI.');
    }
  } catch (error) {
    console.error('Together AI Service Error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.error?.message || 'Failed to generate image via Together AI.');
  }
};

module.exports = { generateImage };
