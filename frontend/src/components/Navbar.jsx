import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "#319795",
      color: "#fff",
      fontFamily: "Arial, sans-serif"
    }}>
      <div>
        <Link to="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold", fontSize: 20 }}>
          🐶 PET ADOPTION 🐶
        </Link>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>

        {user && user.role === "user" && (
          <Link to="/user" style={{ color: "#fff", textDecoration: "none" }}>Dashboard</Link>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin" style={{ color: "#fff", textDecoration: "none" }}>Admin</Link>
            <Link to="/admin/add-pet" style={{ color: "#fff", textDecoration: "none" }}>Add Pet</Link>
          </>
        )}

        {!user ? (
          <>
            <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>Login</Link>
            <Link to="/register" style={{ color: "#fff", textDecoration: "none" }}>Register</Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#e53e3e",
              border: "none",
              padding: "5px 10px",
              borderRadius: 5,
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
