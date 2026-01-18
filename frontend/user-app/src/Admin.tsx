import { useEffect, useState } from "react";

type FeatureFlags = {
  newButton: boolean;
};

function Admin() {
  const [flags, setFlags] = useState<FeatureFlags | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/flags")
      .then((res) => res.json())
      .then((data: FeatureFlags) => setFlags(data))
      .catch((err) => console.error("Error fetching flags:", err));
  }, []);

  const toggleFlag = (name: keyof FeatureFlags, value: boolean) => {
    fetch(`http://localhost:5000/flags/${name}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: value }),
    })
      .then((res) => res.json())
      .then((data) => setFlags({ ...flags!, [name]: data.enabled }))
      .catch((err) => console.error("Error updating flag:", err));
  };

  if (!flags) return <p>Loading flags...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Admin Feature Toggle</h1>

      <div style={{ marginTop: "1rem" }}>
        <label style={{ marginRight: "1rem" }}>New Button</label>
        <input
          type="checkbox"
          checked={flags.newButton}
          onChange={(e) => toggleFlag("newButton", e.target.checked)}
        />
      </div>
    </div>
  );
}

export default Admin;
