import React from "react";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#007bff",
      padding: "10px 20px",
      color: "white"
    }}>
      <h2>Library Management</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <a href="/" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="/about" style={{ color: "white", textDecoration: "none" }}>About Us</a>
        <a href="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
