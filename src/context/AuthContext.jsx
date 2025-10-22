import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Login: set context + localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Logout: clear everything
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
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
    <AuthContext.Provider value={{ user, login, logout, updateScore }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to use in components
export const useAuth = () => useContext(AuthContext);
