import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import recordRoute from './routes/recordRoute.js';
import User from './models/User.js';
import dashboardRoute from "./routes/dashboardRoute.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use("/api/dashboard", dashboardRoute);
// Test route
app.get('/', (req, res) => {
  res.send("API is running...");
});

// ✅ TEST USER CREATE (GET)
app.get('/test', async (req, res) => {
  try {
    const user = await User.create({
      name: "John Doe",
      email: "john.doe@example.com",
      password: "password123"
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ MAIN CREATE ROUTE (POST)
app.post('/create', async (req, res) => {
  try {
    console.log("🔥 CREATE ROUTE HIT");

    const user = await User.create({
      name: "John Doe",
      email: "test@gmail.com",
      password: "password123"
    });

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Record routes
app.use('/api/records', recordRoute);

// Start server
const PORT = 5000;

app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);

  try {
    await connectDB();
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ DB error:", err);
  }
});