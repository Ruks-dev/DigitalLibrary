import { ArrowUpRight, BookOpen, Plus } from "lucide-react";
import BookCover from "../library/BookCover";
import EmptyState from "../common/EmptyState";

export default function CurrentlyReading({ books, onNavigate, onProgress }) {
  const currentBooks = books.filter(book => book.status === "Reading");

  return (
    <section className="panel reading-panel">
      <div className="panel-heading">
        <div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Currently reading</h2></div>
        <button className="round-arrow" onClick={() => onNavigate("library")} aria-label="View library">
          <ArrowUpRight size={17} />
        </button>
      </div>
      {currentBooks.length ? currentBooks.slice(0, 2).map(book => (
        <div className="current-book" key={book.id}>
          <BookCover book={book} />
          <div className="current-info">
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <div className="progress-meta">
              <span>{book.progress}% completed</span>
              <span>{Math.round((book.progress / 100) * book.totalPages || 0)} / {book.totalPages || "—"} pages</span>
            </div>
            <div className="progress-track"><div style={{ width: `${book.progress}%` }} /></div>
            <button className="subtle-button" onClick={() => onProgress(book.id, Math.min(100, book.progress + 10))}>
              Update progress <Plus size={13} />
            </button>
          </div>
        </div>
      )) : (
        <EmptyState icon={<BookOpen />} title="Nothing in progress yet" text="Add a book and start your next reading adventure." />
      )}
    </section>
  );
}
