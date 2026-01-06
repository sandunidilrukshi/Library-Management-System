import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Routes
import bookRoutes from "./routes/bookRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import issueRoutes from "./routes/issueRoutes.js";

// Models (for dashboard)
import Book from "./models/Book.js";
import Issue from "./models/Issue.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// ================= ROUTES ================= //

// Dashboard route
app.get("/api/dashboard", async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const issuedBooks = await Issue.countDocuments({ returnDate: null });

    res.json({ totalBooks, issuedBooks });
  } catch (error) {
    console.error("Dashboard error:", error.message);
    res.status(500).json({ message: "Dashboard error" });
  }
});

// Auth routes
app.use("/api/auth", authRoutes);

// Book routes (protected inside bookRoutes.js with auth middleware)
app.use("/api/books", bookRoutes);

// Issue & Return routes
app.use("/api/issues", issueRoutes);

// ================= SERVER ================= //

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
