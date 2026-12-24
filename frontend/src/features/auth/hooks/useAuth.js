import { useCallback, useContext } from "react";
import { AuthContext } from "../Auth.Context";
import { checkAuthApi, loginApi, registerApi } from "../services/auth.api";

export const useAuth = () => {
  const {
    user,
    setUser,
    loading,
    setLoading,
    error,
    setError,
    isAuthenticated,
    setIsAuthenticated,
    setIsInitializing,
    isInitializing,
  } = useContext(AuthContext);

  const handleLogin = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await loginApi(userData.email, userData.password);
      setUser(result.data.user);
      setIsAuthenticated(true);
      return result;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await registerApi(
        userData.name,
        userData.email,
        userData.password,
      );
      console.log("handleRegister result:", result);
      setUser(result.data.user);
      setIsAuthenticated(true);
      return result;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = useCallback(async () => {
    try {
      const result = await checkAuthApi();
      setUser(result.data.user);
      setIsAuthenticated(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsInitializing(false);
    }
  }, [setError, setIsAuthenticated, setIsInitializing, setUser]);

  return {
    user,
    loading,
    error,
    handleLogin,
    handleRegister,
    isAuthenticated,
    isInitializing,
    checkAuth,
  };
};
