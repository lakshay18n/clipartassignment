import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UploadButton = ({ onPress, disabled, title, icon }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled}
      onPress={onPress}
      className={`flex-row items-center justify-center py-4 px-6 rounded-2xl shadow-lg border-b-4 border-indigo-700
        ${disabled ? 'bg-indigo-300 border-indigo-200' : 'bg-indigo-600'}`}
    >
      <Ionicons name={icon} size={24} color="white" className="mr-2" />
      <Text className="text-white font-bold text-lg ml-2">{title}</Text>
    </TouchableOpacity>
  );
};

export default UploadButton;
