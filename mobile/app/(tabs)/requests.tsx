import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { requestService } from "@/services/api";
import { RequestCard, SearchBar, FilterChips, LoadingState } from "@/components/UIComponents";
import { router } from "expo-router";

export default function RequestsScreen() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Pending", "Verified", "Approved", "Allocated", "Delivered"];

  useEffect(() => {
    const loadRequests = async () => {
      setLoading(true);
      try {
        const data = await requestService.getAll();
        setRequests(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadRequests();
  }, []);

  const filteredRequests = requests.filter((req) => {
    const matchesSearch = req.title.toLowerCase().includes(search.toLowerCase()) || req.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = selectedFilter === "All" || req.status.toLowerCase() === selectedFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  if (loading) return <LoadingState message="Loading requests..." />;

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-bold text-slate-800">Relief Requests</Text>
        <TouchableOpacity onPress={() => router.push("/create-request")} className="bg-orange-500 px-4 py-2 rounded-lg">
          <Text className="text-white font-bold">+ New Request</Text>
        </TouchableOpacity>
      </View>

      <SearchBar placeholder="Search by title or location..." value={search} onChangeText={setSearch} onClear={() => setSearch("")} />
      <FilterChips filters={filters} selectedFilter={selectedFilter} onSelect={setSelectedFilter} />

      <ScrollView className="flex-1">
        {filteredRequests.length === 0 ? (
          <Text className="text-slate-500 text-center py-8">No requests found.</Text>
        ) : (
          filteredRequests.map((req) => <RequestCard key={req.id} request={req} onPress={() => router.push(`/request/${req.id}`)} />)
        )}
      </ScrollView>
    </View>
  );
}