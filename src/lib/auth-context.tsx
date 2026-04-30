import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type User, getStoredUser, clearAuth, setAuthToken } from "./api";
import { authAPI } from "./api";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, isHost?: boolean) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function HotelAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authAPI.login({ email, password });
    const { token, user: userData } = response.data;
    setAuthToken(token, userData);
    setUser(userData);
  };

  const register = async (name: string, email: string, password: string, isHost = false) => {
    const response = await authAPI.register({ name, email, password, isHost });
    const { token, user: userData } = response.data;
    setAuthToken(token, userData);
    setUser(userData);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useHotelAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useHotelAuth must be used within HotelAuthProvider");
  return context;
}