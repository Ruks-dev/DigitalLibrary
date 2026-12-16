import { Quote } from "lucide-react";
import PageHeading from "../components/common/PageHeading";
import JournalList from "../components/journal/JournalList";

export default function Journal({ entries, onAdd }) {
  return (
    <>
      <PageHeading
        eyebrow="NOTES FROM YOUR READING LIFE"
        title="Reading journal"
        description="Little thoughts, favourite lines and memories from the pages you've read."
        action={onAdd}
        actionLabel="Write an entry"
      />
      <div className="journal-layout">
        <div className="journal-intro">
          <Quote size={24} />
          <h2>Between the pages...</h2>
          <p>Keep the thoughts you don't want to forget. Your reading life, in your own words.</p>
          <div className="journal-flower">✿</div>
        </div>
        <JournalList entries={entries} />
      </div>
    </>
  );
}
