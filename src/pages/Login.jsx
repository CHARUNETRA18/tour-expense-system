import { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // ✅ trims spaces + correct credentials
    if (user.trim() === "admin" && pass.trim() === "123") {
      localStorage.setItem("loggedIn", "true");
      onLogin(true);
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={wrap}>
      <div style={card}>
        <h2>Login</h2>

        <input
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          style={input}
        />

        <button onClick={handleLogin} style={btn}>
          Login
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

// 🎨 styles
const wrap = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
};

const card = {
  padding: "30px",
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const input = {
  display: "block",
  margin: "10px 0",
  padding: "10px",
  width: "250px",
};

const btn = {
  padding: "10px",
  width: "100%",
  background: "#6366f1",
  color: "white",
  border: "none",
  cursor: "pointer",
};