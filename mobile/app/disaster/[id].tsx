import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { disasterService, requestService } from "@/services/api";
import { Card, StatCard, StatusBadge, LoadingState, RequestCard } from "@/components/UIComponents";
import { router, useLocalSearchParams } from "expo-router";

export default function DisasterDetailScreen() {
  const { id } = useLocalSearchParams();
  const [disaster, setDisaster] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [disasterData, requestsData] = await Promise.all([
          disasterService.getById(id as string),
          requestService.getAll(),
        ]);
        setDisaster(disasterData);
        setRequests(requestsData.filter((r: any) => r.disasterId === id));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading || !disaster) return <LoadingState message="Loading disaster details..." />;

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <TouchableOpacity onPress={() => router.back()} className="mb-4">
        <Text className="text-orange-500 font-medium">← Back</Text>
      </TouchableOpacity>

      <Card className="mb-4">
        <View className="flex-row justify-between items-start mb-3">
          <Text className="text-2xl font-bold text-slate-800">{disaster.name}</Text>
          <StatusBadge status={disaster.severity} />
        </View>

        <View className="flex-row flex-wrap gap-4 mb-3 text-sm text-slate-600">
          <View className="flex-row items-center gap-1"><Text>📍</Text><Text>{disaster.location}</Text></View>
          <View className="flex-row items-center gap-1"><Text>🌪️</Text><Text>{disaster.type}</Text></View>
          <View className="flex-row items-center gap-1"><Text>📊</Text><Text>{disaster.status}</Text></View>
          <View className="flex-row items-center gap-1"><Text>👥</Text><Text>{disaster.affectedPopulation.toLocaleString()} affected</Text></View>
          <View className="flex-row items-center gap-1"><Text>📅</Text><Text>{new Date(disaster.startDate).toLocaleDateString()}</Text></View>
        </View>

        <Text className="text-slate-700">{disaster.description}</Text>
      </Card>

      <View className="flex-row gap-4 mb-6">
        <StatCard title="Requests" value={requests.length} icon="📋" />
        <StatCard title="Pending" value={requests.filter(r => r.status === "pending").length} icon="⏳" />
        <StatCard title="Approved" value={requests.filter(r => r.status === "approved").length} icon="✅" />
      </View>

      <Text className="text-lg font-bold text-slate-800 mb-3">Associated Requests</Text>
      <View>
        {requests.length === 0 ? (
          <Text className="text-slate-500 text-center py-4">No requests for this disaster.</Text>
        ) : (
          requests.map((req) => <RequestCard key={req.id} request={req} onPress={() => router.push(`/request/${req.id}`)} />)
        )}
      </View>
    </ScrollView>
  );
}