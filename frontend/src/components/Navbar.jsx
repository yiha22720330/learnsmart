import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <div>

          <h1 className="text-2xl font-bold text-blue-600">
            TodoMaster
          </h1>

          <p className="text-gray-500 text-sm">
            Welcome, {user?.name}
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;