import { useNavigate } from "react-router-dom";
import { logoutUser } from "../features/auth/authService";
import { useAuth } from "../features/auth/AuthContext"

function Navbar() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
      navigate("/login", { replace: true});
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }
  return (
    <header
      className="
        h-20 w-full
        flex items-center justify-between
        px-8
        border-b border-gray-700
      "
    >
      <h1 className="text-3xl font-medium">
        Brainly
      </h1>

      <button 
        onClick={handleLogout}
        className="text-xl hover:text-white transition-colors cursor-pointer">
          Logout
      </button>
    </header>
  );
}

export default Navbar;

