const db = require("./src/db");

const express = require("express");
const cors = require("cors");
const flagsRoutes = require("./src/routes/flagsRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/flags", flagsRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
