import JournalEntry from "./JournalEntry";

export default function JournalList({ entries }) {
  return (
    <div className="journal-entries">
      {entries.map(entry => <JournalEntry key={entry.id} entry={entry} />)}
    </div>
  );
}
