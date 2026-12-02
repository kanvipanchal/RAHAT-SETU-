import { View, Text, ScrollView, TouchableOpacity, Alert, TextInput } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input } from "@/components/CommonComponents";
import { disasterService, requestService } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import { useState, useEffect } from "react";
import { Disaster } from "@/types";

const requestSchema = z.object({
  disasterId: z.string().min(1, "Select a disaster"),
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum(["food", "water", "medical", "shelter", "clothing", "other"]),
  priority: z.enum(["low", "medium", "high", "critical"]),
  location: z.string().min(3, "Location is required"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
});

type RequestForm = z.infer<typeof requestSchema>;

const categories = [
  { value: "food", label: "🍱 Food" },
  { value: "water", label: "💧 Water" },
  { value: "medical", label: "💊 Medical" },
  { value: "shelter", label: "🏠 Shelter" },
  { value: "clothing", label: "👕 Clothing" },
  { value: "other", label: "📦 Other" },
];

const priorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

export default function CreateRequestScreen() {
  const { user } = useAuth();
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [loadingDisasters, setLoadingDisasters] = useState(true);
  const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm<RequestForm>({
    resolver: zodResolver(requestSchema),
    defaultValues: { disasterId: "", title: "", description: "", category: "food", priority: "medium", location: "", quantity: 1 }
  });

  useEffect(() => {
    const loadDisasters = async () => {
      setLoadingDisasters(true);
      try {
        const data = await disasterService.getAll();
        setDisasters((data as Disaster[]).filter((d: Disaster) => d.status === "active"));
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingDisasters(false);
      }
    };
    loadDisasters();
  }, []);

  const onSubmit = async (data: RequestForm) => {
    try {
      await requestService.create({ ...data, userId: user?.id || "5" });
      Alert.alert("Success", "Relief request created successfully!");
      router.replace("/requests");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 24, flexGrow: 1 }}>
      <Text className="text-2xl font-bold text-slate-800 mb-6">Create Relief Request</Text>

      <View className="mb-4">
        <Text className="text-sm font-medium text-slate-700 mb-1">Disaster / Incident</Text>
        {loadingDisasters ? (
          <Text className="text-slate-500">Loading...</Text>
        ) : (
          <View className="flex-row flex-wrap gap-2">
            {disasters.map((d) => (
              <TouchableOpacity
                key={d.id}
                onPress={() => setValue("disasterId", String(d.id))}
                className={`px-3 py-2 rounded-lg border ${watch("disasterId") === String(d.id) ? "bg-orange-500 border-orange-500" : "bg-white border-slate-300"}`}
              >
                <Text className={`text-sm ${watch("disasterId") === String(d.id) ? "text-white" : "text-slate-700"}`}>{d.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {errors.disasterId && <Text className="text-red-500 text-xs mt-1">{errors.disasterId.message as string}</Text>}
      </View>

      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <Input label="Request Title" placeholder="e.g., Emergency Food for 500 families" onChangeText={onChange} value={value} error={errors.title?.message as string} />
        )}
      />

      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <Text className="text-sm font-medium text-slate-700 mb-1">Description</Text>
            <TextInput
              placeholder="Describe the need in detail..."
              onChangeText={onChange}
              value={value}
              className="border border-slate-300 rounded-lg bg-white p-3 text-base min-h-[100px]"
              multiline
            />
            {errors.description && <Text className="text-red-500 text-xs mt-1">{errors.description.message as string}</Text>}
          </View>
        )}
      />

      <View className="mb-4">
        <Text className="text-sm font-medium text-slate-700 mb-1">Category</Text>
        <View className="flex-row flex-wrap gap-2">
          {categories.map((c) => (
            <TouchableOpacity
              key={c.value}
              onPress={() => setValue("category", c.value as any)}
              className={`px-3 py-2 rounded-lg border ${watch("category") === c.value ? "bg-orange-500 border-orange-500" : "bg-white border-slate-300"}`}
            >
              <Text className={`text-sm ${watch("category") === c.value ? "text-white" : "text-slate-700"}`}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-slate-700 mb-1">Priority</Text>
        <View className="flex-row gap-2">
          {priorities.map((p) => (
            <TouchableOpacity
              key={p.value}
              onPress={() => setValue("priority", p.value as any)}
              className={`px-4 py-2 rounded-lg border ${watch("priority") === p.value ? "bg-orange-500 border-orange-500" : "bg-white border-slate-300"}`}
            >
              <Text className={`text-sm ${watch("priority") === p.value ? "text-white" : "text-slate-700"}`}>{p.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Controller
        control={control}
        name="location"
        render={({ field: { onChange, value } }) => (
          <Input label="Delivery Location" placeholder="e.g., Alappuzha Relief Camp, Block A" onChangeText={onChange} value={value} error={errors.location?.message as string} />
        )}
      />

      <Controller
        control={control}
        name="quantity"
        render={({ field: { onChange, value } }) => (
          <Input label="Quantity Needed" placeholder="Number of units/people" onChangeText={(t) => onChange(parseInt(t) || 0)} value={String(value || "")} error={errors.quantity?.message as string} />
        )}
      />

      <Button title="Submit Request" onPress={handleSubmit(onSubmit)} className="mt-8 mb-10" />
    </ScrollView>
  );
}
