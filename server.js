const express = require("express");
const cors = require("cors");
const apiRoutes = require("./routes/api.routes");

const app = express();

app.use(cors());

app.use(express.json());

// API routes
app.use("/api", apiRoutes);

app.use(cors());

// Health check
app.get("/", (req, res) => {
  res.send("Express backend is running 🚀");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
