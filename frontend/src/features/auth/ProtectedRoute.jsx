
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute() {
  const { user, authLoading } = useAuth();

  // Wait until authentication check is complete
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111111] text-white">
        Checking authentication...
      </div>
    );
  }

  // Redirect to login if user is not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
