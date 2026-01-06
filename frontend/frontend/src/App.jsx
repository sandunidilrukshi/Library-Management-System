import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route }
from "react-router-dom";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";

const API = "http://localhost:5000/api";

function App() {
  
  const [books, setBooks] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [email, setEmail] = useState("");
  const [newBook, setNewBook] = useState({ title: "", author: "", quantity: 0 });
  const [editBook, setEditBook] = useState(null); // { _id, title, author, quantity }

  // Login (email-only)
  const login = async () => {
    if (!email) return alert("Enter your email");
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        alert("Logged in successfully!");
      } else {
        alert("Login failed: No token received");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Login failed");
    }
  };

  // Load books
  const loadBooks = async () => {
    if (!token) return alert("Please login first");
    try {
      const res = await fetch(`${API}/books`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error("Load Books Error:", err);
    }
  };

  // Add book
  const addBook = async () => {
    const { title, author, quantity } = newBook;
    if (!title || !author || quantity === null || quantity === undefined) {
      return alert("Title, author, and quantity are required");
    }
    try {
      const res = await fetch(`${API}/books/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, author, quantity: Number(quantity) })
      });
      if (!res.ok) {
        const err = await res.json();
        return alert(`Add failed: ${err.message || res.statusText}`);
      }
      await res.json();
      setNewBook({ title: "", author: "", quantity: 0 });
      await loadBooks();
    } catch (err) {
      console.error("AddBook Error:", err);
    }
  };

  // Prepare edit
  const startEdit = (book) => setEditBook({ ...book });

  // Update book
  const updateBook = async () => {
    if (!editBook) return;
    const { _id, title, author, quantity } = editBook;
    try {
      const res = await fetch(`${API}/books/update/${_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, author, quantity: Number(quantity) })
      });
      if (!res.ok) {
        const err = await res.json();
        return alert(`Update failed: ${err.message || res.statusText}`);
      }
      await res.json();
      setEditBook(null);
      await loadBooks();
    } catch (err) {
      console.error("UpdateBook Error:", err);
    }
  };

  // Delete book
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      const res = await fetch(`${API}/books/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const err = await res.json();
        return alert(`Delete failed: ${err.message || res.statusText}`);
      }
      await loadBooks();
    } catch (err) {
      console.error("DeleteBook Error:", err);
    }
  };

    // Issue book
const issueBook = async (id) => {
  console.log("Button clicked, issuing book:", id);
  console.log("Issuing book:", id);
  try {
    const res = await fetch("http://localhost:5000/api/books/issue", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },

    });
    if (!res.ok) {
      const err = await res.json();
      return alert(`Issue failed: ${err.message || res.statusText}`);
    }
    const data = await res.json();
    console.log("Response data:", data);
    alert(data.message);
    await loadBooks(); // refresh list
  } catch (err) {
    console.error("IssueBook Error:", err);
  }
};

  

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home route contains your library management UI */}
        <Route
          path="/"
          element={
            <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
              <h1>📖 Library Management System</h1>

              {!token && (
                <div style={{ marginBottom: "16px" }}>
                  <input
                    type="text"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ padding: "8px", marginRight: "8px" }}
                  />
                  <button onClick={login} style={{ padding: "8px 12px" }}>
                    Login
                  </button>
                </div>
              )}

              {token && (
                <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                  <button
                    onClick={loadBooks}
                    style={{
                      padding: "8px 12px",
                      background: "green",
                      color: "white",
                      border: "none",
                      borderRadius: "4px"
                    }}
                  >
                    View Books
                  </button>
                </div>
              )}

              {/* Add Book Form */}
              {token && (
                <div
                  style={{
                    marginTop: "10px",
                    border: "1px solid #ddd",
                    padding: "12px",
                    borderRadius: "6px"
                  }}
                >
                  <h3>Add Book</h3>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <input
                      placeholder="Title"
                      value={newBook.title}
                      onChange={(e) =>
                        setNewBook({ ...newBook, title: e.target.value })
                      }
                      style={{ padding: "8px" }}
                    />
                    <input
                      placeholder="Author"
                      value={newBook.author}
                      onChange={(e) =>
                        setNewBook({ ...newBook, author: e.target.value })
                      }
                      style={{ padding: "8px" }}
                    />
                    <input
                      type="number"
                      placeholder="Quantity"
                      value={newBook.quantity}
                      onChange={(e) =>
                        setNewBook({ ...newBook, quantity: e.target.value })
                      }
                      style={{ padding: "8px", width: "120px" }}
                    />
                    <button
                      onClick={addBook}
                      style={{
                        padding: "8px 12px",
                        background: "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: "4px"
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              )}

              {/* Books Table */}
              {books.length > 0 && (
                <table
                  border="1"
                  cellPadding="8"
                  style={{
                    marginTop: "20px",
                    borderCollapse: "collapse",
                    width: "100%"
                  }}
                >
                  <thead style={{ background: "#f0f0f0" }}>
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Quantity</th>
                      <th style={{ width: "220px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book) => (
                      <tr key={book._id}>
                        <td>{book.title || "Untitled"}</td>
                        <td>{book.author || "Unknown"}</td>
                        <td>{book.quantity ?? 0}</td>
                        <td>
                          <button
                            onClick={() => startEdit(book)}
                            style={{ marginRight: "8px" }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteBook(book._id)}
                            style={{
                              background: "crimson",
                              color: "white",
                              marginRight: "8px"
                            }}
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => issueBook(book._id)}
                            style={{ background: "orange", color: "white" }}
                          >
                            Issue
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* Edit modal */}
              {editBook && (
                <div
                  style={{
                    marginTop: "16px",
                    border: "1px solid #ddd",
                    padding: "12px",
                    borderRadius: "6px"
                  }}
                >
                  <h3>Edit Book</h3>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <input
                      placeholder="Title"
                      value={editBook.title}
                      onChange={(e) =>
                        setEditBook({ ...editBook, title: e.target.value })
                      }
                      style={{ padding: "8px" }}
                    />
                    <input
                      placeholder="Author"
                      value={editBook.author}
                      onChange={(e) =>
                        setEditBook({ ...editBook, author: e.target.value })
                      }
                      style={{ padding: "8px" }}
                    />
                    <input
                      type="number"
                      placeholder="Quantity"
                      value={editBook.quantity}
                      onChange={(e) =>
                        setEditBook({ ...editBook, quantity: e.target.value })
                      }
                      style={{ padding: "8px", width: "120px" }}
                    />
                    <button
                      onClick={updateBook}
                      style={{
                        padding: "8px 12px",
                        background: "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "4px"
                      }}
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditBook(null)}
                      style={{ padding: "8px 12px" }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {books.length === 0 && token && (
                <p style={{ marginTop: "20px" }}>
                  No books found. Try adding some first!
                </p>
              )}
            </div>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;







