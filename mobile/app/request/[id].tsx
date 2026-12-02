import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import React, { useState, useEffect } from "react";
import { requestService, allocationService, deliveryService, disasterService } from "@/services/api";
import { Card, StatCard, StatusBadge, PriorityBadge, LoadingState, RequestCard } from "@/components/UIComponents";
import { router, useLocalSearchParams } from "expo-router";
import { Input } from "@/components/CommonComponents";

export default function RequestDetailScreen() {
  const { id } = useLocalSearchParams();
  const [request, setRequest] = useState<any>(null);
  const [disaster, setDisaster] = useState<any>(null);
  const [allocationsData, setAllocationsData] = useState<any[]>([]);
  const [deliveries, setDeliveries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newAllocationQty, setNewAllocationQty] = useState("");
  const [selectedInventory, setSelectedInventory] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const reqData = await requestService.getById(id as string);
        const allocData = await allocationService.getAll();
        const delData = await deliveryService.getAll();

        setRequest(reqData);
        if (reqData?.disasterId) {
          const d = await disasterService.getById(reqData.disasterId);
          setDisaster(d);
        }
        const reqAllocations = allocData.filter((a: any) => a.requestId === id);
        setAllocationsData(reqAllocations);
        const allocIds = reqAllocations.map((a: any) => a.id);
        setDeliveries(delData.filter((d: any) => allocIds.includes(d.allocationId)));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const updateStatus = async (newStatus: string) => {
    setUpdating(true);
    try {
      await requestService.updateStatus(id as string, newStatus);
      setRequest({ ...request, status: newStatus });
      Alert.alert("Success", `Request status updated to ${newStatus}`);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setUpdating(false);
    }
  };

  const createAllocation = async () => {
    if (!selectedInventory || !newAllocationQty) return;
    try {
      const allocation = await allocationService.create({
        requestId: id as string,
        inventoryItemId: selectedInventory,
        allocatedQuantity: parseInt(newAllocationQty) || 0,
        allocatedBy: "2",
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      Alert.alert("Success", "Allocation created successfully!");
      setNewAllocationQty("");
      setSelectedInventory("");

      // Refresh allocations
      const allocData = await allocationService.getAll();
      setAllocationsData(allocData.filter((a: any) => a.requestId === id));

      await updateStatus("allocated");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  if (loading || !request) return <LoadingState message="Loading request details..." />;

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <TouchableOpacity onPress={() => router.back()} className="mb-4">
        <Text className="text-orange-500 font-medium">← Back</Text>
      </TouchableOpacity>

      <Card className="mb-4">
        <View className="flex-row justify-between items-start mb-3">
          <Text className="text-xl font-bold text-slate-800 flex-1 mr-2">{request.title}</Text>
          <View className="flex-row items-center gap-2">
            <PriorityBadge priority={request.priority} />
            <StatusBadge status={request.status} type="request" />
          </View>
        </View>

        <View className="flex-row flex-wrap gap-4 mb-3 text-sm text-slate-600">
          <View className="flex-row items-center gap-1"><Text>📍</Text><Text>{request.location}</Text></View>
          <View className="flex-row items-center gap-1"><Text>🏷️</Text><Text>{request.category}</Text></View>
          <View className="flex-row items-center gap-1"><Text>📦</Text><Text>Qty: {request.quantity}</Text></View>
          {disaster && <View className="flex-row items-center gap-1"><Text>🌪️</Text><Text>{disaster.name}</Text></View>}
        </View>

        <Text className="text-slate-700 mb-3">{request.description}</Text>

        <View className="flex-row justify-between items-center pt-3 border-t border-slate-200">
          <Text className="text-xs text-slate-500">Created: {new Date(request.createdAt).toLocaleString()}</Text>
          <Text className="text-xs text-slate-500">Updated: {new Date(request.updatedAt).toLocaleString()}</Text>
        </View>
      </Card>

      <View className="flex-row gap-4 mb-6">
        <StatCard title="Allocations" value={allocationsData.length} icon="🔄" />
        <StatCard title="Deliveries" value={deliveries.length} icon="🚚" />
        <StatCard title="Delivered" value={deliveries.filter(d => d.status === "delivered").length} icon="✅" />
      </View>

      {allocationsData.length > 0 && (
        <>
          <Text className="text-lg font-bold text-slate-800 mb-3">Allocations</Text>
          <View className="mb-6">
            {allocationsData.map((alloc) => (
              <Card key={alloc.id} className="mb-3">
                <View className="flex-row justify-between items-center mb-1">
                  <Text className="font-bold text-slate-800">Allocation {alloc.id}</Text>
                  <StatusBadge status={alloc.status} />
                </View>
                <Text className="text-sm text-slate-600">Qty: {alloc.allocatedQuantity} | Created: {new Date(alloc.createdAt).toLocaleDateString()}</Text>
              </Card>
            ))}
          </View>
        </>
      )}

      {deliveries.length > 0 && (
        <>
          <Text className="text-lg font-bold text-slate-800 mb-3">Deliveries</Text>
          <View>
            {deliveries.map((del) => (
              <Card key={del.id} className="mb-3">
                <View className="flex-row justify-between items-start mb-1">
                  <Text className="font-bold text-slate-800">Delivery {del.id}</Text>
                  <StatusBadge status={del.status} type="delivery" />
                </View>
                <View className="gap-1 text-sm text-slate-600">
                  <Text>{del.startLocation} → {del.endLocation}</Text>
                  {del.estimatedArrival && <Text>ETA: {new Date(del.estimatedArrival).toLocaleString()}</Text>}
                </View>
              </Card>
            ))}
          </View>
        </>
      )}

      <View className="mt-6 pt-4 border-t border-slate-200">
        <Text className="text-lg font-bold text-slate-800 mb-3">Update Status</Text>
        <View className="flex-row flex-wrap gap-2">
          {["pending", "verified", "approved", "allocated", "delivered", "rejected"].map((status) => (
            <TouchableOpacity
              key={status}
              onPress={() => updateStatus(status)}
              disabled={updating || request.status === status}
              className={`px-3 py-2 rounded-lg border ${request.status === status ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-slate-300 text-slate-700"}`}
            >
              <Text className="text-sm capitalize">{status}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="mt-6 pt-4 border-t border-slate-200">
        <Text className="text-lg font-bold text-slate-800 mb-3">Create Allocation</Text>
        <View className="mb-3">
          <Text className="text-sm font-medium text-slate-700 mb-1">Select Inventory Item</Text>
          <View className="flex-row flex-wrap gap-2">
            {['INV001', 'INV002', 'INV003', 'INV004', 'INV005'].map((itemId) => (
              <TouchableOpacity
                key={itemId}
                onPress={() => setSelectedInventory(itemId)}
                className={`px-3 py-2 rounded-lg border ${selectedInventory === itemId ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-slate-300 text-slate-700"}`}
              >
                <Text className="text-sm">{itemId}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="mb-3">
          <Text className="text-sm font-medium text-slate-700 mb-1">Allocation Details</Text>
          <View className="flex-row gap-3 items-end">
            <View className="flex-1">
              <Input label="Quantity" placeholder="Allocated quantity" onChangeText={setNewAllocationQty} value={newAllocationQty} />
            </View>
            <TouchableOpacity onPress={createAllocation} className="bg-orange-500 px-6 py-3 rounded-lg">
              <Text className="text-white font-bold">Create</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
