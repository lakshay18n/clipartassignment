require('dotenv').config();
const { generateImage } = require('./services/togetherService');
const { getFinalPrompt } = require('./utils/prompts');

async function test() {
  const style = 'cartoon';
  const prompt = getFinalPrompt(style);
  console.log(`Testing with style: ${style}`);
  console.log(`Prompt: ${prompt}`);

  try {
    const imageUrl = await generateImage(prompt);
    console.log('Success!');
    console.log('Image URL:', imageUrl);
  } catch (error) {
    console.error('Test Failed:', error.message);
  }
}

test();
