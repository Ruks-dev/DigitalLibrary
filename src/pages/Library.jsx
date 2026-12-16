import { BookOpen, Library as LibraryIcon, Plus } from "lucide-react";
import PageHeading from "../components/common/PageHeading";
import EmptyState from "../components/common/EmptyState";
import LibraryFilters from "../components/library/LibraryFilters";
import BookGrid from "../components/library/BookGrid";
import BookCover from "../components/library/BookCover";
import { availableBooks } from "../data/availableBooks";

export default function Library({ books, filter, onFilterChange, search, onSearchChange, onAdd, onDelete, onProgress, onOpen, onAddAvailable }) {
  return (
    <>
      <PageHeading
        eyebrow="YOUR PERSONAL COLLECTION"
        title="My library"
        description="Every story has a place on your shelf."
        action={onAdd}
      />
      <LibraryFilters filter={filter} onFilterChange={onFilterChange} search={search} onSearchChange={onSearchChange} />
      {books.length ? (
        <BookGrid books={books} onDelete={onDelete} onProgress={onProgress} onOpen={onOpen} className="library-grid" />
      ) : (
        <EmptyState
          icon={<LibraryIcon />}
          title="No books found"
          text="Try a different search or add a new book to your shelf."
          action={onAdd}
          actionLabel="Add your first book"
        />
      )}

      <section className="available-books-section">
        <div className="section-title-row">
          <div><div className="eyebrow">READ SOMETHING BEAUTIFUL</div><h2>Available to read</h2></div>
          <span className="available-note">Public-domain previews</span>
        </div>
        <div className="available-book-grid">
          {availableBooks.map(book => {
            const added = books.some(libraryBook => String(libraryBook.sourceId) === String(book.id));
            return (
              <article className="available-book-card" key={book.id}>
                <BookCover book={book} />
                <div>
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <span>{book.description}</span>
                  <div className="available-actions">
                    <button onClick={() => onOpen(book)}><BookOpen size={13} /> Read preview</button>
                    <button disabled={added} onClick={() => onAddAvailable(book)}>
                      <Plus size={13} /> {added ? "Added" : "Add to library"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
