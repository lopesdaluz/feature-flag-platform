import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Admin from "./Admin";

type FeatureFlags = {
  newButton: boolean;
  darkMode: boolean;
};

function UserPage() {
  const [flags, setFlags] = useState<FeatureFlags | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/flags")
      .then((res) => res.json())
      .then((data: FeatureFlags) => setFlags(data))
      .catch((err) => console.error("Error fetching flags:", err));
  }, []);

  if (!flags) return <p>Loading features...</p>;

  return (
  <div
    style={{
      minHeight: "100vh",
      background: flags.darkMode ? "#1a1a1a" : "#fff", // darkMode background
      color: flags.darkMode ? "#fff" : "#000",          // text color
    
    }}
  >
    <h1>Feature Flag Demo</h1>
    {flags.newButton ? (
      <button
        style={{
          background: "green",
          color: "white",
          padding: "1rem 2rem",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        🚀 New Button
      </button>
    ) : (
      <button
        style={{
          background: "gray",
          color: "white",
          padding: "1rem 2rem",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Old Button
      </button>
    )}
  </div>
);

}

function App() {
  return (
    <Router>
      <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ marginRight: "1rem" }}>User Page</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<UserPage />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
