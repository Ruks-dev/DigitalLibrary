import { BookOpen, MoreHorizontal, Star } from "lucide-react";
import BookCover from "./BookCover";

export default function BookCard({ book, onDelete, onProgress, onOpen, compact = false }) {
  return (
    <article className={`book-card ${compact ? "compact" : ""}`}>
      <div className="book-card-cover-wrap">
        <BookCover book={book} />
        <span className={`status-pill ${book.status.toLowerCase().replaceAll(" ", "-")}`}>{book.status}</span>
        {onDelete && (
          <button className="book-more" title="Remove book" onClick={() => onDelete(book)}>
            <MoreHorizontal size={17} />
          </button>
        )}
      </div>
      <div className="book-card-info">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <div className="book-card-bottom">
          <span>{book.category}</span>
          {book.rating > 0 && <span className="rating"><Star size={12} fill="currentColor" /> {book.rating}.0</span>}
        </div>
        {onOpen && (
          <button className="read-book-button" onClick={() => onOpen(book)}>
            <BookOpen size={13} /> Open & read
          </button>
        )}
        {book.status === "Reading" && onProgress && (
          <div className="card-progress">
            <div className="progress-track"><div style={{ width: `${book.progress}%` }} /></div>
            <small>{book.progress}% read</small>
          </div>
        )}
      </div>
    </article>
  );
}
