import { createContext, useState } from "react";

export const AuthContext = createContext({});

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        isAuthenticated,
        setUser,
        setLoading,
        setError,
        setIsAuthenticated,
        isInitializing,
        setIsInitializing,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
