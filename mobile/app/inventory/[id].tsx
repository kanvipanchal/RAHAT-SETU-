import { View, Text, ScrollView, TouchableOpacity, Alert, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { inventoryService } from "@/services/api";
import { Card, LoadingState } from "@/components/UIComponents";
import { router, useLocalSearchParams } from "expo-router";

export default function InventoryDetailScreen() {
  const { id } = useLocalSearchParams();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStock, setNewStock] = useState("");

  useEffect(() => {
    const loadItem = async () => {
      setLoading(true);
      try {
        const data = await inventoryService.getById(id as string);
        setItem(data);
        if (data) setNewStock(String(data.currentStock));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id]);

  const updateStock = async () => {
    const qty = parseInt(newStock) || 0;
    setUpdating(true);
    try {
      await inventoryService.updateStock(id as string, qty);
      setItem({ ...item, currentStock: qty });
      Alert.alert("Success", "Stock updated successfully!");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading || !item) return <LoadingState message="Loading item details..." />;

  const isLowStock = item.currentStock <= item.minStock;
  const stockPercentage = Math.min((item.currentStock / item.maxStock) * 100, 100);

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <TouchableOpacity onPress={() => router.back()} className="mb-4">
        <Text className="text-orange-500 font-medium">← Back</Text>
      </TouchableOpacity>

      <Card className="mb-4">
        <View className="flex-row justify-between items-start mb-3">
          <Text className="text-2xl font-bold text-slate-800">{item.name}</Text>
          {isLowStock && (
            <View className="px-2 py-1 rounded-full bg-red-100">
              <Text className="text-xs font-medium text-red-700">Low Stock</Text>
            </View>
          )}
        </View>

        <View className="flex-row flex-wrap gap-4 mb-3 text-sm text-slate-600">
          <View className="flex-row items-center gap-1"><Text>🏷️</Text><Text>{item.category}</Text></View>
          <View className="flex-row items-center gap-1"><Text>📦</Text><Text>{item.unit}</Text></View>
          <View className="flex-row items-center gap-1"><Text>📍</Text><Text>{item.location}</Text></View>
        </View>

        <View className="gap-3 mb-3">
          <View className="flex-row justify-between">
            <Text className="text-slate-600">Current Stock</Text>
            <Text className="font-bold text-xl text-slate-800">{item.currentStock} {item.unit}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-slate-600">Min / Max</Text>
            <Text className="font-medium text-slate-700">{item.minStock} / {item.maxStock} {item.unit}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-slate-600">Capacity</Text>
            <Text className="font-medium text-slate-700">{Math.round(stockPercentage)}%</Text>
          </View>
        </View>

        <View className="h-2 bg-slate-200 rounded-full overflow-hidden mb-3">
          <View className={`h-full rounded-full ${isLowStock ? "bg-red-500" : "bg-green-500"}`} style={{ width: `${stockPercentage}%` }} />
        </View>

        {item.expiryDate && (
          <View className="flex-row items-center gap-2 text-sm text-slate-600">
            <Text>📅 Expiry:</Text>
            <Text className={new Date(item.expiryDate) < new Date() ? "text-red-600 font-medium" : ""}>{new Date(item.expiryDate).toLocaleDateString()}</Text>
          </View>
        )}

        {item.batchNumber && (
          <View className="flex-row items-center gap-2 text-sm text-slate-600">
            <Text>🔢 Batch:</Text>
            <Text>{item.batchNumber}</Text>
          </View>
        )}

        <View className="flex-row items-center gap-2 text-sm text-slate-500">
          <Text>🕒 Last Updated:</Text>
          <Text>{new Date(item.lastUpdated).toLocaleString()}</Text>
        </View>
      </Card>

      <Card className="mb-4">
        <Text className="text-lg font-bold text-slate-800 mb-3">Update Stock Level</Text>
        <View className="flex-row gap-3 items-end">
          <View className="flex-1">
            <Text className="text-sm font-medium text-slate-700 mb-1">New Quantity</Text>
            <TextInput
              value={newStock}
              onChangeText={setNewStock}
              keyboardType="numeric"
              className="border border-slate-300 rounded-lg bg-white p-3 text-base"
            />
          </View>
          <TouchableOpacity onPress={updateStock} disabled={updating} className="bg-orange-500 px-6 py-3 rounded-lg">
            <Text className="text-white font-bold">{updating ? "Updating..." : "Update"}</Text>
          </TouchableOpacity>
        </View>
      </Card>
    </ScrollView>
  );
}