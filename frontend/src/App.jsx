import AppRoutes from "./AppRoutes";
import AuthProvider from "./features/auth/Auth.Context";

function App() {
  return (
    <>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </>
  );
}

export default App;
