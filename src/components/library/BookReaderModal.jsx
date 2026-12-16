import { ArrowUpRight, BookOpen, X } from "lucide-react";

export default function BookReaderModal({ book, onClose }) {
  if (!book) return null;

  return (
    <div className="reader-backdrop" role="dialog" aria-modal="true" aria-label={`Reading ${book.title}`}>
      <div className="reader-modal">
        <header className="reader-header">
          <div>
            <div className="eyebrow">MAISON DE LIVRES READER</div>
            <h2>{book.title}</h2>
            <p>by {book.author}</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close reader"><X size={20} /></button>
        </header>
        <div className="reader-content">
          <div className="reader-bookmark"><BookOpen size={18} /></div>
          {book.readingText ? (
            book.readingText.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)
          ) : (
            <>
              <p>This book has been added to your personal library.</p>
              <p>Add a reading text or a link to your own copy when you create the book, then reopen it here to continue reading.</p>
            </>
          )}
          {book.readUrl && (
            <a className="reader-full-link" href={book.readUrl} target="_blank" rel="noopener noreferrer">
              Open full book <ArrowUpRight size={15} />
            </a>
          )}
        </div>
        <footer className="reader-footer">A quiet moment between the pages · Maison de Livres</footer>
      </div>
    </div>
  );
}
