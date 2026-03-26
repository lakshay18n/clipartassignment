import Constants from 'expo-constants';

export const GENERATION_STYLES = [
  { id: 'cartoon', label: 'Cartoon' },
  { id: 'anime', label: 'Anime' },
  { id: 'pixel_art', label: 'Pixel Art' },
  { id: 'flat_illustration', label: 'Flat Illustration' },
  { id: 'sketch', label: 'Sketch / Outline' },
];

const getApiBaseUrl = () => {
  // If we have a manually set NGROK or Public URL in env, use it first
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // When building an APK, we need a hardcoded IP if not provided by env
  // The current machine IP is 10.209.104.171
  const machineIp = '10.209.104.171';
  
  const { expoConfig } = Constants;
  
  // When running in Expo Go, hostUri contains the local IP of the dev machine
  const hostUri = expoConfig?.hostUri;
  
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:5000`;
  }

  // Fallback for APK build, using the detected machine IP
  return `http://${machineIp}:5000`;
};

export const API_BASE_URL = getApiBaseUrl();
export const API_GENERATE_ENDPOINT = '/generate';
