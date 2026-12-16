export default function BookCover({ book, className = "" }) {
  function handleError(event) {
    event.currentTarget.style.display = "none";
    event.currentTarget.parentElement.classList.add("cover-fallback");
  }

  return (
    <div className={`book-cover ${className}`}>
      {book.cover && <img src={book.cover} alt={`${book.title} cover`} onError={handleError} />}
      <div className="cover-fallback-content">
        <span>MAISON DE LIVRES</span>
        <b>{book.title}</b>
        <small>{book.author}</small>
      </div>
    </div>
  );
}
