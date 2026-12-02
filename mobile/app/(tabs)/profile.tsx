import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { notificationService, demoNotifications } from "@/services/api";
import { Card, LoadingState } from "@/components/UIComponents";
import { router } from "expo-router";

export default function ProfileScreen() {
  const { user, role, logout } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true);
      try {
        // Use demo notifications from data module - these are already loaded in api.ts
        const data = await notificationService.getAll();
        setNotifications(data);
      } catch (error) {
        console.error(error);
        // Fall back to demo data if service fails
        setNotifications(demoNotifications);
      } finally {
        setLoading(false);
      }
    };
    loadNotifications();
  }, []);

  const handleLogout = async () => {
    await logout();
    router.replace("/");
  };

  if (loading) return <LoadingState message="Loading profile..." />;

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <View className="items-center mb-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <View className="w-20 h-20 bg-orange-100 rounded-full items-center justify-center mb-3">
          <Text className="text-3xl font-bold text-orange-600">{user?.name?.charAt(0) || "U"}</Text>
        </View>
        <Text className="text-xl font-bold text-slate-800">{user?.name || "User"}</Text>
        <Text className="text-sm text-slate-500">{user?.email}</Text>
        <View className="mt-2 px-3 py-1 bg-orange-100 rounded-full">
          <Text className="text-xs font-semibold text-orange-700 capitalize">{role?.replace(/_/g, " ")}</Text>
        </View>
      </View>

      <Text className="text-lg font-bold text-slate-800 mb-3">Notifications</Text>
      <View className="mb-6">
        {notifications.length === 0 ? (
          <Text className="text-slate-500 text-center py-4">No notifications.</Text>
        ) : (
          notifications.map((notif) => (
            <Card key={notif.id} className="mb-3">
              <View className="flex-row justify-between items-start mb-1">
                <Text className="font-bold text-slate-800 flex-1 mr-2">{notif.title}</Text>
                {!notif.isRead && <View className="w-2 h-2 rounded-full bg-orange-500" />}
              </View>
              <Text className="text-sm text-slate-600 mb-2">{notif.message}</Text>
              <Text className="text-xs text-slate-400">{new Date(notif.createdAt).toLocaleString()}</Text>
            </Card>
          ))
        )}
      </View>

      <TouchableOpacity onPress={handleLogout} className="bg-red-500 p-4 rounded-xl items-center mb-8">
        <Text className="text-white font-bold text-base">Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}