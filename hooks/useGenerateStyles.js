import { useState, useCallback } from 'react';
import { generateStyle } from '../services/apiService';
import { GENERATION_STYLES } from '../utils/constants';

/**
 * Hook to manage parallel generation of multiple styles.
 */
export const useGenerateStyles = () => {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState({});
  const [errors, setErrors] = useState({});

  const generateAllStyles = useCallback(async (imageBase64) => {
    // Reset states
    const initialLoading = {};
    const initialResults = {};
    const initialErrors = {};

    GENERATION_STYLES.forEach((style) => {
      initialLoading[style.id] = true;
      initialResults[style.id] = null;
      initialErrors[style.id] = null;
    });

    setLoading(initialLoading);
    setResults(initialResults);
    setErrors(initialErrors);

    // Run all generations in parallel
    const generationPromises = GENERATION_STYLES.map(async (style) => {
      try {
        const result = await generateStyle(imageBase64, style.id);
        setResults((prev) => ({ ...prev, [style.id]: result.imageUrl }));
        setLoading((prev) => ({ ...prev, [style.id]: false }));
      } catch (err) {
        setErrors((prev) => ({ ...prev, [style.id]: 'Failed to generate style' }));
        setLoading((prev) => ({ ...prev, [style.id]: false }));
      }
    });

    // We don't await Promise.all because we want progressive updates
    // But we might want to know when ALL are done or just let them resolve individually
  }, []);

  const retryStyle = useCallback(async (imageBase64, styleId) => {
    setLoading((prev) => ({ ...prev, [styleId]: true }));
    setErrors((prev) => ({ ...prev, [styleId]: null }));

    try {
      const result = await generateStyle(imageBase64, styleId);
      setResults((prev) => ({ ...prev, [styleId]: result.imageUrl }));
      setLoading((prev) => ({ ...prev, [styleId]: false }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, [styleId]: 'Failed to generate style. Please retry.' }));
      setLoading((prev) => ({ ...prev, [styleId]: false }));
    }
  }, []);

  return { results, loading, errors, generateAllStyles, retryStyle };
};
