import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";

const Projected = ({ children }) => {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <div>Loading...</div>; // ya loading dikha do
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default Projected;
