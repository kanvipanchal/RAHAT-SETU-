import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { StatCard, DisasterCard, RequestCard, InventoryCard, DeliveryCard, LoadingState } from "@/components/UIComponents";
import { useAuth } from "@/context/AuthContext";
import { getDashboardStats, demoDisasters, demoRequests, demoInventory, demoDeliveries } from "@/data/demoData";
import { router } from "expo-router";

export default function DashboardScreen() {
  const { user, role } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>({});
  const [recentItems, setRecentItems] = useState<any[]>([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        if (role === "administrator") {
          const disasterStats = getDashboardStats("administrator");
          setStats(disasterStats);
          setRecentItems(demoDisasters.slice(0, 5));
        } else if (role === "relief_coordinator") {
          const coordinatorStats = getDashboardStats("relief_coordinator");
          setStats(coordinatorStats);
          setRecentItems(demoRequests.slice(0, 5));
        } else if (role === "inventory_manager") {
          const inventoryStats = getDashboardStats("inventory_manager");
          setStats(inventoryStats);
          setRecentItems(demoInventory.slice(0, 5));
        } else if (role === "volunteer") {
          const volunteerStats = getDashboardStats("volunteer");
          setStats(volunteerStats);
          setRecentItems(demoDeliveries.slice(0, 5));
        } else {
          const requestStats = getDashboardStats("request_user");
          setStats(requestStats);
          setRecentItems(demoRequests.slice(0, 5));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, [role]);

  if (loading) return <LoadingState message="Loading dashboard..." />;

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <View className="mb-6">
        <Text className="text-2xl font-bold text-slate-800">Welcome, {user?.name || "User"}</Text>
        <Text className="text-sm text-slate-500 capitalize">{role?.replace(/_/g, " ")} Dashboard</Text>
      </View>

      <View className="flex-row gap-4 mb-6">
        {role === "administrator" && (
          <>
            <StatCard title="Active Incidents" value={stats.totalIncidents} icon="🚨" />
            <StatCard title="Total Requests" value={stats.totalRequests} icon="📋" />
          </>
        )}
        {role === "relief_coordinator" && (
          <>
            <StatCard title="Pending Review" value={stats.pendingVerification} icon="⏳" />
            <StatCard title="Approved" value={stats.approvedRequests} icon="✅" />
          </>
        )}
        {role === "inventory_manager" && (
          <>
            <StatCard title="Stock Items" value={stats.availableItems} icon="📦" />
            <StatCard title="Low Stock" value={stats.lowStockItems} icon="⚠️" />
          </>
        )}
        {role === "volunteer" && (
          <>
            <StatCard title="Assigned Deliveries" value={stats.assignedDeliveries} icon="🚚" />
            <StatCard title="Completed" value={stats.completedDeliveries} icon="🏁" />
          </>
        )}
      </View>

      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-lg font-bold text-slate-800">Recent Activity / Items</Text>
        <TouchableOpacity onPress={() => {
          if (role === "inventory_manager") router.push("/inventory");
          else router.push("/requests");
        }}>
          <Text className="text-orange-500 font-medium">View All</Text>
        </TouchableOpacity>
      </View>

      <View className="mb-8">
        {recentItems.length === 0 ? (
          <Text className="text-slate-500 text-center py-4">No recent items found.</Text>
        ) : (
          recentItems.map((item) => {
            if (role === "administrator") return <DisasterCard key={item.id} disaster={item as any} />;
            if (role === "inventory_manager") return <InventoryCard key={item.id} item={item as any} />;
            if (role === "volunteer") return <DeliveryCard key={item.id} delivery={item as any} />;
            return <RequestCard key={item.id} request={item as any} />;
          })
        )}
      </View>
    </ScrollView>
  );
}
