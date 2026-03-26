import React, { useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import { useGenerateStyles } from '../../hooks/useGenerateStyles';
import ImageCard from '../../components/ImageCard/ImageCard';
import { GENERATION_STYLES } from '../../utils/constants';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

const ResultScreen = ({ image, onBack }) => {
  const { results, loading, errors, generateAllStyles, retryStyle } = useGenerateStyles();

  useEffect(() => {
    if (image) {
      generateAllStyles(image.base64);
    }
  }, [image, generateAllStyles]);

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-5 py-4 flex-row items-center border-b border-slate-100 bg-white">
        <TouchableOpacity onPress={onBack} className="p-2 -ml-2">
          <Ionicons name="chevron-back" size={28} color="#1e293b" />
        </TouchableOpacity>
        <View className="flex-1 ml-2">
          <Text className="text-xl font-bold text-slate-800">Generated Styles</Text>
          <Text className="text-slate-400 text-sm">Processing in parallel...</Text>
        </View>
        <Ionicons name="sparkles" size={24} color="#6366f1" />
      </View>

      <FlatList
        data={GENERATION_STYLES}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 15 }}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        ListHeaderComponent={() => (
          <Animated.View entering={FadeInDown} className="mb-6 bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
            <Text className="text-indigo-800 font-bold mb-1">🤖 AI Processing...</Text>
            <Text className="text-indigo-600/80 text-xs">Each style is generated independently for speed.</Text>
          </Animated.View>
        )}
        renderItem={({ item }) => (
          <View style={{ width: '48%' }}>
            <ImageCard
              imageUrl={results[item.id]}
              styleName={item.label}
              loading={loading[item.id]}
              error={errors[item.id]}
              onRetry={() => retryStyle(image.base64, item.id)}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default ResultScreen;
