import * as ImageManipulator from 'expo-image-manipulator';

/**
 * Compresses and resizes an image before upload.
 * @param {string} uri - The local URI of the image.
 * @returns {Promise<{uri: string, base64: string}>}
 */
export const compressImage = async (uri) => {
  try {
    const actions = [
      {
        resize: {
          width: 1024, // Reasonable size for AI model input
        },
      },
    ];

    const result = await ImageManipulator.manipulateAsync(
      uri,
      actions,
      { compress: 0.7, format: ImageManipulator.SaveFormat.PNG, base64: true }
    );

    return {
      ...result,
      base64: `data:image/png;base64,${result.base64}`
    };
  } catch (error) {
    console.error('Error compressing image:', error);
    throw error;
  }
};
