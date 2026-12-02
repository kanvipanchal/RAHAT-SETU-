import { Alert, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@/components/CommonComponents';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import type { UserRole } from '@/types';

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  role: z.enum(["administrator", "relief_coordinator", "inventory_manager", "volunteer", "request_user"]),
  phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

const roles: { value: UserRole; label: string }[] = [
  { value: "administrator", label: "Administrator" },
  { value: "relief_coordinator", label: "Relief Coordinator" },
  { value: "inventory_manager", label: "Inventory Manager" },
  { value: "volunteer", label: "Volunteer" },
  { value: "request_user", label: "Request User" },
];

export default function RegisterScreen() {
  const { register: registerUser } = useAuth();
  const { control, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "request_user", name: "", email: "", password: "", confirmPassword: "", phone: "" }
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser({ name: data.name, email: data.email, password: data.password, role: data.role, phone: data.phone });
      router.replace("/(tabs)/dashboard");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 24, flexGrow: 1, justifyContent: 'center' }}>
      <View className="items-center mb-8">
        <Text className="text-3xl font-bold text-orange-500">Rahat Setu 360</Text>
        <Text className="text-slate-500 mt-1">Create Account</Text>
      </View>

      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <Input label="Full Name" placeholder="Enter your name" onChangeText={onChange} value={value} error={errors.name?.message as string} />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <Input label="Email" placeholder="Enter your email" onChangeText={onChange} value={value} error={errors.email?.message as string} />
        )}
      />

      <Controller
        control={control}
        name="phone"
        render={({ field: { onChange, value } }) => (
          <Input label="Phone (Optional)" placeholder="Enter phone number" onChangeText={onChange} value={value || ""} error={errors.phone?.message as string | undefined} />
        )}
      />

      <Controller
        control={control}
        name="role"
        render={({ field: { onChange, value } }) => (
          <View className="mb-4">
            <Text className="text-sm font-medium text-slate-700 mb-1">Role</Text>
            <View className="flex-row flex-wrap gap-2">
              {roles.map((r) => (
                <TouchableOpacity
                  key={r.value}
                  onPress={() => onChange(r.value)}
                  className={`px-3 py-2 rounded-lg border ${value === r.value ? 'bg-orange-500 border-orange-500' : 'bg-white border-slate-300'}`}
                >
                  <Text className={value === r.value ? 'text-white font-medium text-xs' : 'text-slate-700 font-medium text-xs'}>{r.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {errors.role && <Text className="text-red-500 text-xs mt-1">{errors.role.message as string}</Text>}
          </View>
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <Input label="Password" placeholder="Enter password" secureTextEntry onChangeText={onChange} value={value} error={errors.password?.message as string} />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value } }) => (
          <Input label="Confirm Password" placeholder="Confirm password" secureTextEntry onChangeText={onChange} value={value} error={errors.confirmPassword?.message as string} />
        )}
      />

      <Button title="Register" onPress={handleSubmit(onSubmit)} className="mt-6" />

      <View className="mt-4 items-center">
        <Text className="text-slate-500">Already have an account?</Text>
        <Text onPress={() => router.replace("/")} className="text-orange-500 font-medium mt-1">Login</Text>
      </View>
    </ScrollView>
  );
}