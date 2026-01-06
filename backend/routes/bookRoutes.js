import express from "express";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
  deleteAllBooks,
 
} from "../controllers/bookController.js";

import auth from "../middleware/authMiddleware.js";
import role from "../middleware/roleMiddleware.js";


const router = express.Router();

// 📚 View all books (students + admins)
router.get("/", auth, getBooks);

// ➕ Add book (admin only)
router.post("/add", auth, role("admin"), addBook);

// ✏️ Update book (admin only)
router.put("/update/:id", auth, role("admin"), updateBook);

// ❌ Delete single book (admin only)
router.delete("/delete/:id", auth, role("admin"), deleteBook);

// 🗑️ Delete all books (admin only, optional)
router.delete("/deleteAll", auth, role("admin"), deleteAllBooks);






export default router;




