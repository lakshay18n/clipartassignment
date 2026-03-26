import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { compressImage } from '../utils/imageUtils';

export const useImagePicker = () => {
  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);

  const pickImage = async (useCamera = false) => {
    try {
      const permissionResult = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        setError(`Permission to access ${useCamera ? 'camera' : 'gallery'} is required.`);
        return;
      }

      const result = useCamera
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
            base64: true,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
            base64: true,
          });

      if (!result.canceled) {
        const compressed = await compressImage(result.assets[0].uri);
        setImage(compressed);
        setError(null);
      }
    } catch (err) {
      console.error('Error picking image:', err);
      setError('An error occurred while picking the image.');
    }
  };

  const clearImage = () => {
    setImage(null);
    setError(null);
  };

  return { image, error, pickImage, clearImage };
};
