import React from 'react';
import { View, Text, Image, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useImagePicker } from '../../hooks/useImagePicker';
import UploadButton from '../../components/UploadButton/UploadButton';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';

const HomeScreen = ({ onGenerate }) => {
  const { image, error, pickImage, clearImage } = useImagePicker();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
        <Animated.View entering={FadeInDown.duration(800)} className="mb-8">
          <Text className="text-4xl font-black text-slate-800 tracking-tight">Assignment</Text>
          <Text className="text-4xl font-black text-indigo-600 tracking-tight">Clipart</Text>
          <Text className="text-slate-500 mt-2 font-medium">Transform your photos into artistic clipart with AI.</Text>
        </Animated.View>

        {!image ? (
          <Animated.View entering={FadeInUp.delay(300)} className="flex-1 justify-center items-center">
            <View className="w-full bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 items-center">
              <View className="bg-indigo-50 p-6 rounded-full mb-6">
                <Ionicons name="cloud-upload" size={48} color="#6366f1" />
              </View>
              <Text className="text-xl font-bold text-slate-800 mb-2">Select an Image</Text>
              <Text className="text-slate-400 text-center mb-8 px-4">Upload a high-quality photo for the best AI results.</Text>
              
              <View className="w-full space-y-4">
                <UploadButton 
                  title="Choose from Gallery" 
                  icon="images" 
                  onPress={() => pickImage(false)} 
                />
                <View className="h-4" />
                <UploadButton 
                  title="Take a Photo" 
                  icon="camera" 
                  onPress={() => pickImage(true)} 
                />
              </View>
            </View>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInUp} className="flex-1">
            <View className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 mb-6">
              <View className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4">
                <Image 
                  source={{ uri: image.uri }} 
                  className="w-full h-full" 
                  resizeMode="cover"
                />
                <TouchableOpacity 
                  onPress={clearImage}
                  className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-md"
                >
                  <Ionicons name="close" size={24} color="#ef4444" />
                </TouchableOpacity>
              </View>
              <Text className="text-slate-500 text-center font-medium italic">Image Selected Successfully</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onGenerate(image)}
              className="bg-indigo-600 py-5 rounded-2xl shadow-xl items-center flex-row justify-center"
            >
              <Ionicons name="sparkles" size={24} color="white" className="mr-2" />
              <Text className="text-white font-black text-xl ml-2 uppercase tracking-widest">Generate Clipart</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {error && (
          <View className="mt-4 bg-red-50 p-4 rounded-xl border border-red-100">
            <Text className="text-red-500 text-center font-medium">{error}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
