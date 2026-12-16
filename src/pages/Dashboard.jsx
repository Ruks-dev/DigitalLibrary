import { ArrowUpRight, Compass } from "lucide-react";
import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import StatisticsCards from "../components/dashboard/StatisticsCards";
import CurrentlyReading from "../components/dashboard/CurrentlyReading";
import DailyQuote from "../components/dashboard/DailyQuote";
import RecentBooks from "../components/dashboard/RecentBooks";

export default function Dashboard({ books, completed, reading, want, onNavigate, onProgress }) {
  return (
    <>
      <WelcomeBanner onNavigate={onNavigate} />

      <div className="section-title-row">
        <div><div className="eyebrow">YOUR READING AT A GLANCE</div><h2>Your little library</h2></div>
        <button className="text-link" onClick={() => onNavigate("library")}>View library <ArrowUpRight size={14} /></button>
      </div>
      <StatisticsCards total={books.length} reading={reading} completed={completed} want={want} />

      <div className="content-grid">
        <CurrentlyReading books={books} onNavigate={onNavigate} onProgress={onProgress} />
        <DailyQuote />
      </div>

      <RecentBooks books={books} onNavigate={onNavigate} />

      <section className="community-strip">
        <div className="community-strip-icon"><Compass size={21} /></div>
        <div><b>Good stories are even better when shared.</b><p>Visit the community to see what fellow readers are loving.</p></div>
        <button className="outline-button" onClick={() => onNavigate("community")}>Meet the readers <ArrowUpRight size={15} /></button>
      </section>
    </>
  );
}
