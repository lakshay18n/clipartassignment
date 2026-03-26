const express = require('express');
const router = express.Router();
const { getFinalPrompt } = require('../utils/prompts');
const { generateImage } = require('../services/togetherService');

/**
 * POST /generate
 * Request body: { image: string, style: string }
 */
router.post('/', async (req, res) => {
  try {
    const { image, style } = req.body;

    // 1. Validation
    // Style is required for prompt generation. 
    // Image is optional as Together AI FLUX is text-to-image here.
    if (!style) {
      return res.status(400).json({ error: 'Style is required.' });
    }

    // 2. Map style to prompt
    const prompt = getFinalPrompt(style);

    // 3. Call Together AI service
    console.log(`Starting generation for style: ${style}`);
    const imageUrl = await generateImage(prompt);

    // 4. Respond
    res.json({ imageUrl });
  } catch (error) {
    console.error('Route error:', error.message);
    res.status(500).json({ error: error.message || 'Failed to generate image.' });
  }
});

module.exports = router;
