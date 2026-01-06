const API = "http://localhost:5000/api";

function loadBooks() {
  const token = localStorage.getItem("token"); // get JWT from login
  if (!token) {
    alert("Please login first!");
    return;
  }

  fetch(`${API}/books`, {
    method: "GET",
    headers: {
      "Authorization": token,    // include token for protected routes
      "Content-Type": "application/json"
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log(data);  // you can display it in your HTML
      const list = document.getElementById("booksList");
      list.innerHTML = "";  // clear previous

      data.forEach(book => {
        const li = document.createElement("li");
        li.textContent = `${book.title} by ${book.author} (Qty: ${book.quantity})`;
        list.appendChild(li);
      });
    })
    .catch(err => console.error(err));
}