import { View, Text, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { disasterService } from "@/services/api";
import { DisasterCard, SearchBar, FilterChips, LoadingState } from "@/components/UIComponents";
import { router } from "expo-router";

export default function DisastersScreen() {
  const [disasters, setDisasters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Active", "Monitoring", "Resolved"];

  useEffect(() => {
    const loadDisasters = async () => {
      setLoading(true);
      try {
        const data = await disasterService.getAll();
        setDisasters(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadDisasters();
  }, []);

  const filtered = disasters.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = selectedFilter === "All" || d.status.toLowerCase() === selectedFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  if (loading) return <LoadingState message="Loading disasters..." />;

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold text-slate-800 mb-4">Disasters & Incidents</Text>

      <SearchBar placeholder="Search by name or location..." value={search} onChangeText={setSearch} onClear={() => setSearch("")} />
      <FilterChips filters={filters} selectedFilter={selectedFilter} onSelect={setSelectedFilter} />

      <ScrollView className="flex-1">
        {filtered.length === 0 ? (
          <Text className="text-slate-500 text-center py-8">No disasters found.</Text>
        ) : (
          filtered.map((d) => <DisasterCard key={d.id} disaster={d} onPress={() => router.push(`/disaster/${d.id}`)} />)
        )}
      </ScrollView>
    </View>
  );
}