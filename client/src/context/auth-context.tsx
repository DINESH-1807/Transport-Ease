import React, { createContext, useState, useContext, useEffect } from "react";

interface User {
  id: string;
  username: string;
  email: string;
  role: "user" | "owner";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: "user" | "owner") => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (err) {
        // Invalid stored user, clear it
        localStorage.removeItem("user");
      }
    }
  }, []);

  const login = async (email: string, password: string, role: "user" | "owner" = "user") => {
    setIsLoading(true);
    setError(null);

    try {
      // This is a mock implementation for the frontend
      // In a real app, you would call your API here
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create a mock user based on provided credentials
      const newUser: User = {
        id: Math.random().toString(36).substring(2, 9),
        username: email.split('@')[0],
        email,
        role
      };
      
      // Store user in local storage
      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);
    } catch (err) {
      setError("Failed to login. Please check your credentials and try again.");
      throw new Error("Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isLoading,
    error
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  return context;
};
