import React, { useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

const LoaderSkeleton = ({ width = '100%', height = 200, borderRadius = 12 }) => {
  const animatedValue = new Animated.Value(0);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  const opacity = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.7, 0.3],
  });

  return (
    <View
      className="bg-slate-200 overflow-hidden"
      style={{ width, height, borderRadius }}
    >
      <Animated.View
        className="flex-1 bg-slate-300"
        style={{ opacity }}
      />
    </View>
  );
};

export default LoaderSkeleton;
