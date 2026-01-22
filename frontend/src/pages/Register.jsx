import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../utils/axiosConfig";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/register", { name, email, password });
      login({ ...res.data.user, token: res.data.token });

      alert("Registration successful!");
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/user");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleRegister}>
        <h2 style={styles.title}>Create Account 🐶</h2>
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
        <button style={styles.button} disabled={loading}>{loading ? "Registering..." : "Register"}</button>
        <p style={styles.footerText}>
          Already have an account? <Link to="/login" style={styles.link}>Login</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f1f2f6" },
  card: { background: "#fff", padding: 35, width: "100%", maxWidth: 400, borderRadius: 14, boxShadow: "0 10px 30px rgba(0,0,0,0.2)" },
  title: { textAlign: "center", marginBottom: 10 },
  input: { width: "100%", padding: 12, marginBottom: 15, borderRadius: 8, border: "1px solid #ccc" },
  button: { width: "100%", padding: 12, borderRadius: 8, border: "none", background: "#3498db", color: "#fff", fontWeight: "bold", cursor: "pointer" },
  footerText: { marginTop: 15, textAlign: "center" },
  link: { color: "#3498db", fontWeight: "bold", textDecoration: "none" },
};
