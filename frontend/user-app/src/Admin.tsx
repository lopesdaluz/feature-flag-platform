import { useEffect, useState } from "react";

type FeatureFlags = {
  newButton: boolean;
};

export default function Admin() {
  const [flags, setFlags] = useState<FeatureFlags | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/flags")
      .then(res => res.json())
      .then(data => setFlags(data))
      .catch(err => console.error(err));
  }, []);

  const toggleFlag = (name: keyof FeatureFlags) => {
    if (!flags) return;

    const newValue = !flags[name];

    fetch(`http://localhost:5000/flags/${name}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: newValue }),
    })
      .then(res => res.json())
      .then(data => setFlags(prev => ({ ...prev, [name]: data.enabled })))
      .catch(err => console.error(err));
  };

  if (!flags) return <p>Loading feature flags...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Admin Panel</h1>
      {Object.entries(flags).map(([name, enabled]) => (
        <div
          key={name}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <span>{name}</span>
          <button
            onClick={() => toggleFlag(name as keyof FeatureFlags)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              border: "none",
              cursor: "pointer",
              background: enabled ? "green" : "gray",
              color: "white",
            }}
          >
            {enabled ? "Enabled" : "Disabled"}
          </button>
        </div>
      ))}
    </div>
  );
}
