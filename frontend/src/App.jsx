import { useEffect } from "react";
import AppRoutes from "./AppRoutes";
import AuthProvider from "./features/auth/Auth.Context";
import { useAuth } from "./features/auth/hooks/useAuth";

function AppContent() {
  const { checkAuth } = useAuth(); // ✅ ab Provider ke andar hai

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return <AppRoutes />;
}
function App() {
  return (
    <>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </>
  );
}

export default App;
