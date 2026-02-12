import express from "express";
import path from "path";
import {
  readBooks,
  addBook,
  deleteBook,
  searchBooks
} from "./services/bookFileDb";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

// HOME
app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

// GET ALL BOOKS
app.get("/books", (req, res) => {
  const books = readBooks();
  res.json(books);
});

// ADD BOOK
app.post("/books/add", (req, res) => {
  const { bookName } = req.body;

  if (!bookName || bookName.trim() === "") {
    return res.status(400).send("Book name is required");
  }

  try {
    addBook(bookName);
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error saving book");
  }
});

// DELETE BOOK
app.get("/books/delete/:id", (req, res) => {
  const bookNo = Number(req.params.id);

  const success = deleteBook(bookNo);

  if (!success) {
    return res.status(404).send("Book not found");
  }

  res.redirect("/");
});

// SEARCH BOOK
app.get("/books/search", (req, res) => {
  const keyword = String(req.query.keyword || "");

  const results = searchBooks(keyword);
  res.json(results);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
