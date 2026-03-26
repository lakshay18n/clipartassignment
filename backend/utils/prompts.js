const STYLE_PROMPTS = {
  cartoon: "cartoon style, vibrant colors",
  anime: "anime style, japanese animation",
  pixel: "pixel art, 8-bit",
  flat: "flat illustration, minimal vector",
  sketch: "pencil sketch, black and white"
};

/**
 * Generates the final AI prompt for a given style.
 * @param {string} style - The requested style.
 * @returns {string} - The complete prompt.
 */
const getFinalPrompt = (style) => {
  const stylePrompt = STYLE_PROMPTS[style] || STYLE_PROMPTS.cartoon;
  return `High-quality portrait of same person, preserve facial features, ${stylePrompt}, detailed, studio lighting`;
};

module.exports = { getFinalPrompt };
