import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("userToken");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedToken) {
      setToken(JSON.parse(savedToken));
    }
  }, []);

  // Login
  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("userToken", JSON.stringify(jwtToken));
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("userToken");
  };

  // Update score in context + localStorage
  const updateScore = (newScore) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, score: newScore };
      localStorage.setItem("user", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, updateScore }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to use in components
export const useAuth = () => useContext(AuthContext);
