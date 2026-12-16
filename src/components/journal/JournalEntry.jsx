export default function JournalEntry({ entry }) {
  return (
    <article className="journal-entry">
      <div className="entry-date">{entry.date}</div>
      <h3>{entry.title}</h3>
      <p>{entry.text}</p>
      <span className="entry-heart">♡</span>
    </article>
  );
}
