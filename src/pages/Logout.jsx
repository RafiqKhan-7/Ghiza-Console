
import { useNavigate } from "react-router-dom";
// import { LogOut } from "lucide-react";
import { FiLogOut } from "react-icons/fi";
import api from "../api/axios";


function Logout() {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login", { replace: true });
    }
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-lg px-4 py-2 text-red-600 transition"
    >
      <span>Logout</span>
      <FiLogOut className="rotate-270" />
    </button>
  );
}

export default Logout;
