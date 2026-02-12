import fs from "fs";
import path from "path";

export interface Book {
  bookNo: number;
  bookName: string;
}

const dbPath = path.join(process.cwd(), "data", "books.json");

// READ ALL BOOKS
export function readBooks(): Book[] {
  const raw = fs.readFileSync(dbPath, "utf-8");
  const data = JSON.parse(raw);
  return data.books;
}

// ADD BOOK
export function addBook(bookName: string): Book {
  if (!bookName || bookName.trim() === "") {
    throw new Error("Book name is required");
  }

  const raw = fs.readFileSync(dbPath, "utf-8");
  const data = JSON.parse(raw);
  const books: Book[] = data.books;

  const maxNo =
    books.length > 0 ? Math.max(...books.map(b => b.bookNo)) : 0;

  const newBook: Book = {
    bookNo: maxNo + 1,
    bookName: bookName.trim()
  };

  books.push(newBook);

  fs.writeFileSync(
    dbPath,
    JSON.stringify({ books }, null, 2),
    "utf-8"
  );

  return newBook;
}

// DELETE BOOK
export function deleteBook(bookNo: number): boolean {
  const raw = fs.readFileSync(dbPath, "utf-8");
  const data = JSON.parse(raw);
  const books: Book[] = data.books;

  const newBooks = books.filter(b => b.bookNo !== bookNo);

  if (newBooks.length === books.length) {
    return false;
  }

  fs.writeFileSync(
    dbPath,
    JSON.stringify({ books: newBooks }, null, 2),
    "utf-8"
  );

  return true;
}

// SEARCH BOOK
export function searchBooks(keyword: string): Book[] {
  const raw = fs.readFileSync(dbPath, "utf-8");
  const data = JSON.parse(raw);
  const books: Book[] = data.books;

  return books.filter(b =>
    b.bookName.toLowerCase().includes(keyword.toLowerCase())
  );
}
