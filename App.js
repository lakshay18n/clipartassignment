import "./global.css";
import React, { useState, useCallback } from 'react';
import { View, StatusBar } from 'react-native';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import ResultScreen from './screens/ResultScreen/ResultScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { pingBackend } from './services/apiService';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedImage, setSelectedImage] = useState(null);

  React.useEffect(() => {
    // Check connectivity on startup
    pingBackend();
  }, []);

  const handleGenerate = useCallback((image) => {
    setSelectedImage(image);
    setCurrentScreen('results');
  }, []);

  const handleBack = useCallback(() => {
    setCurrentScreen('home');
    setSelectedImage(null);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View className="flex-1 bg-slate-50">
        <StatusBar barStyle="dark-content" />
        
        {currentScreen === 'home' ? (
          <HomeScreen onGenerate={handleGenerate} />
        ) : (
          <ResultScreen image={selectedImage} onBack={handleBack} />
        )}
      </View>
    </GestureHandlerRootView>
  );
}
