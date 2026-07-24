const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const { loginAdmin, registerAdmin } = require("./controllers/authController");
const authRoutes = require("./routes/authRoutes");
const pageRoutes = require("./routes/pageRoutes");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).send("Server Running...");
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/pages", pageRoutes);

// Alias that matches simplified frontend/api examples in the assignment.
app.post("/login", loginAdmin);
app.post("/register", registerAdmin);
app.use("/pages", pageRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
