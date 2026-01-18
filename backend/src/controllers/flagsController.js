const db = require("../db");

// Get all feature flags
const getFlags = (req, res) => {
  const query = "SELECT name, enabled FROM feature_flags";
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database query failed" });
    }
    // Transform results to an object like { newButton: true }
    const flags = {};
    results.forEach((row) => {
      flags[row.name] = !!row.enabled;
    });
    res.json(flags);
  });
};

// Update a feature flag
const updateFlag = (req, res) => {
  const flagName = req.params.name; // get the flag name from the URL
  const { enabled } = req.body; // get the new value from the request body

  const query = "UPDATE feature_flags SET enabled = ? WHERE name = ?";
  db.query(query, [enabled, flagName], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database update failed" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Feature flag not found" });
    }
    res.json({ name: flagName, enabled });
  });
};

module.exports = { getFlags, updateFlag };
