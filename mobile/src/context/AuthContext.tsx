
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import type { UserRole, User } from "@/types";
import { demoUsers, getCurrentUser } from "@/data/demoData";

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  token: string | null;
  loading: boolean;

  login: (email: string, password: string) => Promise<void>;

  register: (data: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    phone?: string;
  }) => Promise<void>;

  logout: () => Promise<void>;

  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PREVIEW_SESSION_KEY = "rahat_setu_ui_preview_role";
const PREVIEW_TOKEN = "UI_PREVIEW_ONLY";

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore locally saved demo session
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedRole = await AsyncStorage.getItem(
          PREVIEW_SESSION_KEY
        );

        if (storedRole) {
          const currentUser = getCurrentUser(
            storedRole as UserRole
          );

          if (currentUser) {
            setUser(currentUser);
            setRole(currentUser.role);
            setToken(PREVIEW_TOKEN);
          }
        }
      } catch (error) {
        console.error("Preview session restoration failed:", error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // Local demo login - NO API or backend request
  const login = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      throw new Error("Please enter your email and password.");
    }

    if (password !== "password123") {
      throw new Error("Invalid demo password. Use password123.");
    }

    // Match the coordinator account displayed on LoginScreen
    const searchEmail =
      normalizedEmail === "coordinator@rahatsetu.org"
        ? "acoordinator@rahatsetu.org"
        : normalizedEmail;

    const selectedUser = demoUsers.find(
      (demoUser) =>
        demoUser.email.toLowerCase() === searchEmail
    );

    if (!selectedUser) {
      throw new Error(
        "Demo account not found. Please use one of the listed demo accounts."
      );
    }

    await AsyncStorage.setItem(
      PREVIEW_SESSION_KEY,
      selectedUser.role
    );

    setUser(selectedUser);
    setRole(selectedUser.role);
    setToken(PREVIEW_TOKEN);
  };

  // Local demo registration - NO API or backend request
  const register = async (data: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    phone?: string;
  }) => {
    const normalizedEmail = data.email.trim().toLowerCase();

    if (!data.name.trim() || !normalizedEmail || !data.password) {
      throw new Error("Please complete all required fields.");
    }

    if (data.password.length < 6) {
      throw new Error("Password must contain at least 6 characters.");
    }

    const existingUser = demoUsers.find(
      (demoUser) =>
        demoUser.email.toLowerCase() === normalizedEmail
    );

    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }

    // Create a temporary local user for UI preview
    const newUser = {
      id: `preview-${Date.now()}`,
      name: data.name.trim(),
      email: normalizedEmail,
      role: data.role,
      phone: data.phone || "",
    } as User;

    await AsyncStorage.setItem(
      PREVIEW_SESSION_KEY,
      newUser.role
    );

    setUser(newUser);
    setRole(newUser.role);
    setToken(PREVIEW_TOKEN);
  };

  // Local logout - NO API request
  const logout = async () => {
    try {
      await AsyncStorage.removeItem(PREVIEW_SESSION_KEY);
    } catch (error) {
      console.error("Preview logout storage error:", error);
    }

    setUser(null);
    setRole(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
};
