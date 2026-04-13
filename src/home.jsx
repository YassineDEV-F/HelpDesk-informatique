import { useState, useEffect } from "react";
import api from "./api";

export default function Home() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    try {
      const res = await api.get("/user");
      setUser(res.data);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const login = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. CSRF Handshake
      await api.get("http://127.0.0.1:8000/sanctum/csrf-cookie");
      // 2. Auth Request
      await api.post("/login", { email, password });
      // 3. Update UI
      await fetchUser();
    } catch (err) {
      alert("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/logout");
      setUser(null);
      window.location.reload(); 
    } catch {
      alert("Logout failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Login-test</h1>

        {user ? (
          <div style={styles.welcomeBox}>
            <h2>Welcome back, <span style={styles.highlight}>{user.name}</span>! 👋</h2>
            <p>You are now connected to the support dashboard.</p>
            <button style={styles.logoutBtn} onClick={logout}>Logout</button>
          </div>
        ) : (
          <form onSubmit={login} style={styles.form}>
            <h2
            style={styles.subTitle}>Sign In</h2>
            <input
              type="email"
              placeholder="Email Address"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" style={styles.loginBtn} disabled={loading}>
              {loading ? "Authenticating..." : "Login"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5', fontFamily: 'Arial, sans-serif' },
  card: { backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px', textAlign: 'center' },
  title: { color: '#1a73e8', marginBottom: '30px' },
  subTitle: { color: '#5f6368', marginBottom: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '6px', border: '1px solid #dadce0', fontSize: '16px' },
  loginBtn: { padding: '12px', backgroundColor: '#1a73e8', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' },
  logoutBtn: { marginTop: '20px', padding: '10px 20px', backgroundColor: '#d93025', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  welcomeBox: { padding: '20px', backgroundColor: '#e8f0fe', borderRadius: '8px' },
  highlight: { color: '#1a73e8' }
};