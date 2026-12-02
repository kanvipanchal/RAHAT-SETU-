import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { inventoryService } from "@/services/api";
import { InventoryCard, SearchBar, FilterChips, LoadingState } from "@/components/UIComponents";
import { useAuth } from "@/context/AuthContext";
import { InventoryItem } from "@/types";

export default function InventoryScreen() {
  const { role } = useAuth();
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Food", "Water", "Medical", "Shelter", "Clothing"];

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await inventoryService.getAll();
        setItems(data as InventoryItem[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [role]);

  const filteredItems = items.filter((item) => {
    const name = item.name || "";
    const location = item.location || "";
    const matchesSearch = name.toLowerCase().includes(search.toLowerCase()) || location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = selectedFilter === "All" || (item.category && item.category.toLowerCase() === selectedFilter.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  if (loading) return <LoadingState message="Loading inventory..." />;

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold text-slate-800 mb-4">Inventory Management</Text>

      <SearchBar placeholder="Search inventory..." value={search} onChangeText={setSearch} onClear={() => setSearch("")} />
      <FilterChips filters={filters} selectedFilter={selectedFilter} onSelect={setSelectedFilter} />

      <ScrollView className="flex-1">
        {filteredItems.length === 0 ? (
          <Text className="text-slate-500 text-center py-8">No inventory items found.</Text>
        ) : (
          filteredItems.map((item) => (
            <InventoryCard key={item.id} item={item} />
          ))
        )}
      </ScrollView>
    </View>
  );
}
