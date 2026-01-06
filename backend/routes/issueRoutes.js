import express from "express";
import auth from "../middleware/authMiddleware.js";
import { issueBook, returnBook } from "../controllers/issueController.js";
import role from "../middleware/roleMiddleware.js";

const router = express.Router();

// routes/bookRoutes.js
router.post("books/issue", auth, role("admin"), issueBook);

// 🔄 Return book (student only)
router.put("./books/return", auth, role("student"), returnBook);

export default router;


