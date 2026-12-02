import { View, Text, ActivityIndicator } from "react-native";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";

export default function SplashScreen() {
  const { loading, isAuthenticated, role } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated && role) {
        router.replace("/(tabs)/dashboard");
      } else {
        router.replace("/");
      }
    }
  }, [loading, isAuthenticated, role]);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-3xl font-bold text-orange-500 mb-4">Rahat Setu 360</Text>
      <Text className="text-slate-500 mb-6">Disaster Relief Management</Text>
      <ActivityIndicator size="large" color="#f97316" />
    </View>
  );
}