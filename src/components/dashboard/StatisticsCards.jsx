import { BookmarkCheck, BookOpen, Clock3, Heart } from "lucide-react";

function StatCard({ icon, label, value, tone, detail }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-detail">{detail}</div>
    </div>
  );
}

export default function StatisticsCards({ total, reading, completed, want }) {
  return (
    <div className="stats-grid">
      <StatCard icon={<BookOpen size={18} />} label="Books in library" value={total} tone="pink" detail="Your growing collection" />
      <StatCard icon={<Clock3 size={18} />} label="Currently reading" value={reading} tone="gold" detail="Stories in progress" />
      <StatCard icon={<BookmarkCheck size={18} />} label="Completed" value={completed} tone="sage" detail="Stories you've finished" />
      <StatCard icon={<Heart size={18} />} label="On your wishlist" value={want} tone="lilac" detail="Up next on your list" />
    </div>
  );
}
