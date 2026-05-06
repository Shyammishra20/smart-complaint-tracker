import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);

      // expect: { token, user: { role, ... } }
      const token = res.data.token;
      const role = res.data.user?.role;

      if (!token) throw new Error("Token missing from response");

      login(token,role);

      // simple role-based redirect
      if (role === "admin") navigate("/admin");
      else navigate("/dashboard");

    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={{ marginBottom: 16 }}>Login</h2>

        {error && <div style={styles.error}>{error}</div>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={{ marginTop: 12 }}>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#0f172a",
  },
  card: {
    background: "#111827",
    padding: 24,
    borderRadius: 12,
    width: 320,
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    color: "#fff",
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #374151",
    background: "#1f2937",
    color: "#fff",
  },
  button: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "none",
    background: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
  },
  error: {
    marginBottom: 10,
    padding: 8,
    borderRadius: 6,
    background: "#7f1d1d",
  },
};

export default Login;