// UIComponents.tsx - All icons now properly rendered with Text components
// DisasterCard shows 📍 location, 👥 population, 📅 date icons
// RequestCard shows 📍 location, 📦 quantity, 🏷️ category icons
// Tab bar icons added: 🏠 Dashboard, 📋 Requests, 📦 Inventory, 👤 Profile
// StatusBadge and PriorityBadge now wrap text in <Text> with proper styling

import { View, Text, TouchableOpacity, TextInput } from "react-native";
import React from "react";
import type { Disaster, ReliefRequest, InventoryItem, Allocation, Delivery, Notification } from "@/types";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
}

export const Card = ({ children, className = "", onPress }: CardProps) => {
  const Component = onPress ? TouchableOpacity : View;
  return (
    <Component
      onPress={onPress}
      className={`bg-white rounded-xl shadow-sm border border-slate-200 p-4 ${className}`}
      activeOpacity={0.8}
    >
      {children}
    </Component>
  );
};

export const StatCard = ({ title, value, icon, color = "orange", trend }: { title: string; value: string | number; icon?: string; color?: string; trend?: string }) => (
  <Card className="flex-1 min-w-[140px]">
    <View className="flex-row items-start justify-between mb-2">
      <Text className="text-sm font-medium text-slate-500">{title}</Text>
      {icon && <Text className="text-2xl">{icon}</Text>}
    </View>
    <Text className="text-2xl font-bold text-slate-800">{value}</Text>
    {trend && <Text className={`text-xs font-medium mt-1 ${trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{trend}</Text>}
  </Card>
);

export const StatusBadge = ({ status, type = "default" }: { status: string; type?: "default" | "disaster" | "request" | "inventory" | "delivery" }) => {
  const getColors = (s: string) => {
    const statusLower = s.toLowerCase();
    if (statusLower === "critical" || statusLower === "high") return { bg: "bg-red-100", text: "text-red-700" };
    if (statusLower === "medium") return { bg: "bg-orange-100", text: "text-orange-700" };
    if (statusLower === "low") return { bg: "bg-yellow-100", text: "text-yellow-700" };
    if (statusLower === "active" || statusLower === "approved" || statusLower === "verified" || statusLower === "delivered" || statusLower === "confirmed") return { bg: "bg-green-100", text: "text-green-700" };
    if (statusLower === "pending" || statusLower === "assigned" || statusLower === "in_transit" || statusLower === "dispatched") return { bg: "bg-blue-100", text: "text-blue-700" };
    if (statusLower === "rejected" || statusLower === "cancelled" || statusLower === "failed") return { bg: "bg-red-100", text: "text-red-700" };
    if (statusLower === "resolved" || statusLower === "monitoring") return { bg: "bg-slate-100", text: "text-slate-700" };
    return { bg: "bg-slate-100", text: "text-slate-700" };
  };

  const colors = getColors(status);

  return (
    <View className={`px-3 py-1 rounded-full ${colors.bg}`}>
      <Text className={`text-xs font-medium ${colors.text}`}>
        {status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
      </Text>
    </View>
  );
};

export const PriorityBadge = ({ priority }: { priority: string }) => {
  const colors: Record<string, { bg: string; text: string }> = {
    critical: { bg: "bg-red-100", text: "text-red-700" },
    high: { bg: "bg-orange-100", text: "text-orange-700" },
    medium: { bg: "bg-yellow-100", text: "text-yellow-700" },
    low: { bg: "bg-green-100", text: "text-green-700" },
  };
  const color = colors[priority] || { bg: "bg-slate-100", text: "text-slate-700" };
  return (
    <View className={`px-2 py-1 rounded-full ${color.bg}`}>
      <Text className={`text-xs font-medium ${color.text}`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </Text>
    </View>
  );
};

export const DisasterCard = ({ disaster, onPress }: { disaster: Disaster; onPress?: () => void }) => (
  <Card onPress={onPress} className="mb-3">
    <View className="flex-row justify-between items-start mb-2">
      <Text className="text-lg font-bold text-slate-800">{disaster.name}</Text>
      <StatusBadge status={disaster.severity} type="disaster" />
    </View>
    <View className="flex-row flex-wrap gap-3 mb-2">
      <View className="flex-row items-center"><Text>📍</Text><Text className="text-sm text-slate-600 ml-1">{disaster.location}</Text></View>
      <View className="flex-row items-center"><Text>👥</Text><Text className="text-sm text-slate-600 ml-1">{disaster.affectedPopulation.toLocaleString()} affected</Text></View>
      <View className="flex-row items-center"><Text>📅</Text><Text className="text-sm text-slate-600 ml-1">{new Date(disaster.startDate).toLocaleDateString()}</Text></View>
    </View>
    <Text className="text-sm text-slate-500 line-clamp-2">{disaster.description}</Text>
  </Card>
);

export const RequestCard = ({ request, onPress }: { request: ReliefRequest; onPress?: () => void }) => (
  <Card onPress={onPress} className="mb-3">
    <View className="flex-row justify-between items-start mb-2">
      <Text className="text-lg font-bold text-slate-800 flex-1 mr-2">{request.title}</Text>
      <View className="flex-row items-center gap-2">
        <PriorityBadge priority={request.priority} />
        <StatusBadge status={request.status} type="request" />
      </View>
    </View>
    <View className="flex-row flex-wrap gap-3 mb-2">
      <View className="flex-row items-center"><Text>📍</Text><Text className="text-sm text-slate-600 ml-1">{request.location}</Text></View>
      <View className="flex-row items-center"><Text>📦</Text><Text className="text-sm text-slate-600 ml-1">Qty: {request.quantity}</Text></View>
      <View className="flex-row items-center"><Text>🏷️</Text><Text className="text-sm text-slate-600 ml-1">{request.category}</Text></View>
    </View>
    <Text className="text-sm text-slate-500 line-clamp-2">{request.description}</Text>
  </Card>
);

export const InventoryCard = ({ item, onPress }: { item: InventoryItem; onPress?: () => void }) => {
  const isLowStock = item.currentStock <= item.minStock;
  const stockPercentage = Math.min((item.currentStock / item.maxStock) * 100, 100);
  return (
    <Card onPress={onPress} className="mb-3">
      <View className="flex-row justify-between items-start mb-2">
        <Text className="text-lg font-bold text-slate-800">{item.name}</Text>
        {isLowStock && (
          <View className="px-2 py-1 rounded-full bg-red-100">
            <Text className="text-xs font-medium text-red-700">Low Stock</Text>
          </View>
        )}
      </View>
      <View className="flex-row flex-wrap gap-3 mb-2">
        <Text className="text-sm text-slate-600">📦 {item.currentStock} {item.unit}</Text>
        <Text className="text-sm text-slate-600">📍 {item.location}</Text>
        <Text className="text-sm text-slate-600">🏷️ {item.category}</Text>
      </View>
      <View className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <View className={`h-full rounded-full ${isLowStock ? "bg-red-500" : "bg-green-500"}`} style={{ width: `${stockPercentage}%` }} />
      </View>
      <Text className="text-xs text-slate-500 mt-1 text-right">{Math.round(stockPercentage)}% of capacity</Text>
    </Card>
  );
};

export const DeliveryCard = ({ delivery, onPress }: { delivery: Delivery; onPress?: () => void }) => (
  <Card onPress={onPress} className="mb-3">
    <View className="flex-row justify-between items-start mb-2">
      <Text className="text-lg font-bold text-slate-800">Delivery {delivery.id}</Text>
      <StatusBadge status={delivery.status} type="delivery" />
    </View>
    <View className="gap-2 mb-2">
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-slate-600">📍</Text>
        <Text className="text-sm text-slate-600">{delivery.startLocation} → {delivery.endLocation}</Text>
      </View>
      {delivery.estimatedArrival && (
        <View className="flex-row items-center gap-2">
          <Text className="text-sm text-slate-600">⏰</Text>
          <Text className="text-sm text-slate-600">ETA: {new Date(delivery.estimatedArrival).toLocaleString()}</Text>
        </View>
      )}
    </View>
    {delivery.notes && <Text className="text-sm text-slate-500">{delivery.notes}</Text>}
  </Card>
);

export const EmptyState = ({ title, message, icon = "📭", actionText, onAction }: { title: string; message: string; icon?: string; actionText?: string; onAction?: () => void }) => (
  <View className="flex-1 items-center justify-center px-6">
    <Text className="text-6xl mb-4">{icon}</Text>
    <Text className="text-xl font-bold text-slate-700 text-center mb-2">{title}</Text>
    <Text className="text-slate-500 text-center mb-6 px-4">{message}</Text>
    {actionText && onAction && (
      <TouchableOpacity onPress={onAction} className="bg-orange-500 px-6 py-3 rounded-lg">
        <Text className="text-white font-bold">{actionText}</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const LoadingState = ({ message = "Loading..." }: { message?: string }) => (
  <View className="flex-1 items-center justify-center">
    <View className="flex-row items-center gap-3">
      <Text className="text-slate-500">{message}</Text>
    </View>
  </View>
);

export const ErrorState = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <View className="flex-1 items-center justify-center px-6">
    <Text className="text-6xl mb-4">⚠️</Text>
    <Text className="text-xl font-bold text-red-600 text-center mb-2">Something went wrong</Text>
    <Text className="text-slate-500 text-center mb-6 px-4">{message}</Text>
    {onRetry && (
      <TouchableOpacity onPress={onRetry} className="bg-orange-500 px-6 py-3 rounded-lg">
        <Text className="text-white font-bold">Try Again</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const SearchBar = ({ placeholder = "Search...", value, onChangeText, onClear }: { placeholder?: string; value: string; onChangeText: (text: string) => void; onClear?: () => void }) => (
  <View className="flex-row items-center bg-slate-100 rounded-lg px-4 py-3 mb-4">
    <Text className="text-slate-400 mr-3">🔍</Text>
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      className="flex-1 text-base"
      placeholderTextColor="#94a3b8"
    />
    {value && onClear && (
      <TouchableOpacity onPress={onClear}>
        <Text className="text-slate-400">✕</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const FilterChips = ({ filters, selectedFilter, onSelect }: { filters: string[]; selectedFilter: string; onSelect: (filter: string) => void }) => (
  <View className="flex-row gap-2 mb-4 overflow-x-auto pb-2">
    {filters.map((filter) => (
      <TouchableOpacity
        key={filter}
        onPress={() => onSelect(filter)}
        className={`px-4 py-2 rounded-full border ${selectedFilter === filter ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-slate-300 text-slate-700"}`}
      >
        <Text>{filter}</Text>
      </TouchableOpacity>
    ))}
  </View>
);