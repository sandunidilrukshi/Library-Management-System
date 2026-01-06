import Issue from "../models/Issue.js";
import Book from "../models/Book.js";

// ISSUE BOOK
export const issueBook = async (req, res) => {
    console.log("Backend route hit, bookId:", req.params.id || req.body.bookId);
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.quantity <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    book.quantity -= 1;
    await book.save();

    const issue = new Issue({
      book: book._id,
       user: req.user.id, // from auth middleware 
       issuedAt: new Date()
      
    });

    await issue.save();
    res.json({ message: "Book issued" });
  } catch (error) {
    console.error("IssueBook Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// RETURN BOOK
export const returnBook = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id).populate("bookId");

    if (!issue) {
      return res.status(404).json({ message: "Issue record not found" });
    }

    issue.returnDate = new Date();

    const lateDays =
      (issue.returnDate - issue.dueDate) / (1000 * 60 * 60 * 24);

    issue.fine = lateDays > 0 ? lateDays * 10 : 0;

    issue.bookId.quantity += 1;
    await issue.bookId.save();

    await issue.save();
    res.json({ message: "Book returned", fine: issue.fine });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

