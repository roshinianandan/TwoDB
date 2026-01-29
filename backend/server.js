// ✅ Load environment variables from .env (LOCAL)
// On Render, env vars come from Render dashboard (still works fine)
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Render gives PORT automatically
const PORT = process.env.PORT || 4000;

// ✅ Must be set in .env (local) OR Render env vars (production)
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is missing. Set it in .env or Render Environment variables.");
  process.exit(1);
}

// ✅ Connect to MongoDB Atlas
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });

// ✅ Schemas + Models
const userSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, unique: true },
    password: { type: String },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String },
    price: { type: Number },
    quantity: { type: Number },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
const Product = mongoose.model("Product", productSchema);

// ✅ Health check
app.get("/", (_req, res) => {
  res.send("✅ API Running");
});

// ✅ USERS
app.post("/auth/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ message: "User saved", data: user });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

app.get("/auth/users", async (_req, res) => {
  try {
    const users = await User.find().sort({ _id: -1 });
    res.json(users);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ✅ PRODUCTS
app.post("/auth/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: "Product saved", data: product });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

app.get("/auth/products", async (_req, res) => {
  try {
    const products = await Product.find().sort({ _id: -1 });
    res.json(products);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
