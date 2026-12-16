import BookCard from "./BookCard";

export default function BookGrid({ books, onDelete, onProgress, onOpen, className = "" }) {
  return (
    <div className={`book-grid ${className}`}>
      {books.map(book => (
        <BookCard key={book.id} book={book} onDelete={onDelete} onProgress={onProgress} onOpen={onOpen} />
      ))}
    </div>
  );
}
