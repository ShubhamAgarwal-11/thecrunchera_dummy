const express = require("express");
const apiRoutes = require("./routes/api.routes");

const app = express();

app.use(express.json());

// API routes
app.use("/api", apiRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Express backend is running 🚀");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
