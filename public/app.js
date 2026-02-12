async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();

  renderBooks(books);
}

async function deleteBook(id) {
  await fetch(`/books/delete/${id}`);
  loadBooks();
}

async function searchBook() {
  const keyword = document.getElementById("search-input").value;

  const res = await fetch(`/books/search?keyword=${keyword}`);
  const books = await res.json();

  renderBooks(books);
}

function renderBooks(books) {
  const el = document.getElementById("book-list");

  el.innerHTML = books
    .map(
      b => `
      <div class="book-item">
        <span>${b.bookNo}. ${b.bookName}</span>
        <button class="delete-btn" onclick="deleteBook(${b.bookNo})">
          Delete
        </button>
      </div>
    `
    )
    .join("");
}


window.addEventListener("DOMContentLoaded", loadBooks);
