import { View, Text, TextInput, TouchableOpacity } from "react-native";
import React from "react";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

interface InputProps {
  label?: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  onChangeText: (text: string) => void;
  value: string;
  error?: string;
}

export const Button = ({ title, onPress, variant = "primary", className = "" }: ButtonProps) => {
  const variantStyle = variant === "primary" ? "bg-orange-500" : "bg-slate-800";
  return (
    <TouchableOpacity onPress={onPress} className={`px-4 py-3 rounded-lg items-center justify-center ${variantStyle} ${className}`}>
      <Text className="text-white font-bold text-base">{title}</Text>
    </TouchableOpacity>
  );
};

export const Input = ({ label, placeholder, secureTextEntry, onChangeText, value, error }: InputProps) => (
  <View className="mb-4">
    {label && <Text className="text-sm font-medium text-slate-700 mb-1">{label}</Text>}
    <TextInput
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      onChangeText={onChangeText}
      value={value}
      className="border border-slate-300 rounded-lg bg-white p-3 text-base"
    />
    {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
  </View>
);