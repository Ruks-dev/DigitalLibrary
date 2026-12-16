import { ArrowUpRight } from "lucide-react";

export default function WelcomeBanner({ onNavigate }) {
  return (
    <div className="welcome-banner">
      <div className="welcome-copy">
        <div className="eyebrow">TUESDAY, YOUR READING SANCTUARY AWAITS</div>
        <h1>A lovely day to<br /><em>get lost in a story.</em></h1>
        <p>Make yourself comfortable. Your next favourite chapter is waiting.</p>
        <button className="banner-button" onClick={() => onNavigate("library")}>
          Explore my library <ArrowUpRight size={15} />
        </button>
      </div>
      <div className="welcome-art">
        <div className="art-sun" />
        <div className="art-book book-one" />
        <div className="art-book book-two" />
        <div className="art-book book-three" />
        <div className="art-flower">✿</div>
        <div className="art-caption">slow mornings<br /> & good books</div>
      </div>
      <span className="banner-sparkle sparkle-one">✧</span>
      <span className="banner-sparkle sparkle-two">✦</span>
    </div>
  );
}
