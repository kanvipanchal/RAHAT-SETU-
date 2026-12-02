import { Alert, View, Text, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@/components/CommonComponents';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const { login } = useAuth();
  const { control, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data.email, data.password);
      router.replace("/(tabs)/dashboard");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 24, flexGrow: 1, justifyContent: 'center' }}>
      <View className="items-center mb-8">
        <Text className="text-3xl font-bold text-orange-500">Rahat Setu 360</Text>
        <Text className="text-slate-500 mt-1">Disaster Relief Management</Text>
        <Text className="text-xl font-semibold text-slate-800 mt-6">Sign In</Text>
      </View>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <Input label="Email" placeholder="Enter your email" onChangeText={onChange} value={value} error={errors.email?.message as string} />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <Input label="Password" placeholder="Enter password" secureTextEntry onChangeText={onChange} value={value} error={errors.password?.message as string} />
        )}
      />

      <Button title="Login" onPress={handleSubmit(onSubmit)} className="mt-6" />

      <View className="mt-6 items-center">
        <Text className="text-slate-500">Demo accounts:</Text>
        <Text className="text-xs text-slate-400 mt-1">admin@rahatsetu.org / password123</Text>
        <Text className="text-xs text-slate-400">coordinator@rahatsetu.org / password123</Text>
        <Text className="text-xs text-slate-400">inventory@rahatsetu.org / password123</Text>
        <Text className="text-xs text-slate-400">volunteer@rahatsetu.org / password123</Text>
        <Text className="text-xs text-slate-400">user@rahatsetu.org / password123</Text>
      </View>

      <View className="mt-4 items-center">
        <Text className="text-slate-500">Don&apos;t have an account?</Text>
        <Text onPress={() => router.push("/register")} className="text-orange-500 font-medium mt-1">Register</Text>
      </View>
    </ScrollView>
  );
}