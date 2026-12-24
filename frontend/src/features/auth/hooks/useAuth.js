import { useContext } from "react";
import { AuthContext } from "../Auth.Context";
import { loginApi, registerApi } from "../services/auth.api";

export const useAuth = () => {
  const { user, setUser, loading, setLoading, error, setError } =
    useContext(AuthContext);

  const handleLogin = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await loginApi(userData.email, userData.password);
      setUser(result.data.user);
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
      return result;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    handleLogin,
    handleRegister,
  };
};
