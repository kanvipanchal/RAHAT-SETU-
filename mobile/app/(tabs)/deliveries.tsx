import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { deliveryService } from "@/services/api";
import { DeliveryCard, LoadingState } from "@/components/UIComponents";
import { Delivery } from "@/types";
import { router } from "expo-router";

export default function DeliveriesScreen() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const loadDeliveries = async () => {
      setLoading(true);
      try {
        const data = await deliveryService.getAll();
        setDeliveries(data as Delivery[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadDeliveries();
  }, []);

  const filteredDeliveries = filter === "all"
    ? deliveries
    : deliveries.filter(d => d.status === filter);

  if (loading) return <LoadingState message="Loading deliveries..." />;

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4" contentContainerStyle={{ paddingBottom: 40 }}>
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-bold text-slate-800">Deliveries</Text>
      </View>

      <View className="mb-4">
        <Text className="text-sm font-bold text-slate-700 mb-2">Status Filter</Text>
        <View className="flex-row flex-wrap gap-2">
          {["all", "assigned", "in_transit", "delivered", "failed"].map((status) => (
            <TouchableOpacity
              key={status}
              className={`px-3 py-2 rounded-lg border ${filter === status ? "bg-orange-500 border-orange-500" : "bg-white border-slate-300"}`}
              onPress={() => setFilter(status)}
            >
              <Text className={`text-sm capitalize ${filter === status ? "text-white" : "text-slate-700"}`}>
                {status.replace("_", " ")}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="mb-4">
        {filteredDeliveries.length === 0 ? (
          <Text className="text-slate-500 text-center py-8">No deliveries found.</Text>
        ) : (
          filteredDeliveries.map((delivery) => (
            <DeliveryCard
              key={delivery.id}
              delivery={delivery}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}
