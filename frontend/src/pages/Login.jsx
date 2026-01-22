import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../utils/axiosConfig";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login({ ...res.data.user, token: res.data.token });

      alert("Login successful!");
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/user");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleLogin}>
        <h2 style={styles.title}>Welcome Back 🐾</h2>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button style={styles.button} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p style={styles.footerText}>
          Don’t have an account? <Link to="/register" style={styles.link}>Register</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f1f2f6" },
  card: { background: "#fff", padding: 40, borderRadius: 12, width: 350, display: "flex", flexDirection: "column", alignItems: "center" },
  title: { fontSize: "1.8rem", marginBottom: 15 },
  input: { width: "100%", padding: 12, marginBottom: 15, borderRadius: 8, border: "1px solid #ccc" },
  button: { width: "100%", padding: 12, borderRadius: 8, border: "none", background: "#27ae60", color: "#fff", fontWeight: "bold", cursor: "pointer" },
  footerText: { marginTop: 20, fontSize: 14 },
  link: { color: "#27ae60", textDecoration: "none", fontWeight: "bold" },
};
