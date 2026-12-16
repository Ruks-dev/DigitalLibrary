import { ArrowUpRight } from "lucide-react";
import BookCard from "../library/BookCard";

export default function RecentBooks({ books, onNavigate }) {
  return (
    <section className="recent-section">
      <div className="section-title-row">
        <div><div className="eyebrow">FRESH ON YOUR SHELF</div><h2>Recently added</h2></div>
        <button className="text-link" onClick={() => onNavigate("library")}>See all books <ArrowUpRight size={14} /></button>
      </div>
      <div className="book-grid">
        {books.slice(0, 4).map(book => <BookCard key={book.id} book={book} compact />)}
      </div>
    </section>
  );
}
