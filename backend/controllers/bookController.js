import Book from "../models/Book.js";


// ➕ CREATE (Add Book)
export const addBook = async (req, res) => {
  try {
    const { title, author, quantity } = req.body;

    if (!title || !author || quantity == null) {
      return res.status(400).json({ message: "Title, author, and quantity are required" });
    }

    const book = new Book({ title, author, quantity });
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    console.error("AddBook Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 📚 READ (Get All Books)
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });
    res.json(books);
  } catch (error) {
    console.error("GetBooks Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ✏️ UPDATE (Update Book by ID)
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const book = await Book.findByIdAndUpdate(id, updates, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json(book);
  } catch (error) {
    console.error("UpdateBook Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ❌ DELETE (Delete Book by ID)
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByIdAndDelete(id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error("DeleteBook Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 🗑️ DELETE ALL (Clear all books)
export const deleteAllBooks = async (req, res) => {
  try {
    await Book.deleteMany({});
    res.json({ message: "All books deleted successfully" });
  } catch (error) {
    console.error("DeleteAllBooks Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};



