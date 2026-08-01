
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // Wait until AuthContext finishes checking /auth/me
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="text-2xl font-semibold text-blue-600">
            Loading...
          </div>

          <p className="text-gray-500 mt-2">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  // Authentication check is finished
  // but user is not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User is authenticated
  return children;
}

export default ProtectedRoute;

