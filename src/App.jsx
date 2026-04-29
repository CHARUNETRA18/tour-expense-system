import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import Expense from "./pages/Expense";
import Summary from "./pages/Summary";
import Cash from "./pages/Cash";
import Login from "./pages/Login";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("loggedIn");
    if (saved === "true") setLoggedIn(true);
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  // 👇 LOGIN SCREEN
  if (!loggedIn) {
    return <Login onLogin={setLoggedIn} />;
  }

  // 👇 MAIN APP
  return (
    <BrowserRouter>
      <div className="container">
        <h1>Tour Expense System</h1>

        {/* NAVBAR (NO LOGOUT HERE) */}
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/expense">Add Expense</Link>
          <Link to="/summary">Summary</Link>
          <Link to="/cash">Cash</Link>
        </nav>

        {/* PAGES */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/expense" element={<Expense />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/cash" element={<Cash />} />
        </Routes>

        {/* LOGOUT AT BOTTOM */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={logout}
            style={{
              padding: "12px 25px",
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </BrowserRouter>
  );
}