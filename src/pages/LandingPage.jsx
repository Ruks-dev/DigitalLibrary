import { ArrowRight, BookOpen, Heart, Library, Quote, Sparkles } from "lucide-react";
import ThemeSwitcher from "../components/common/ThemeSwitcher";

export default function LandingPage({ onLogin, onSignup, theme, onThemeChange }) {
  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="landing-brand">
          <div className="brand-mark"><BookOpen size={19} strokeWidth={1.5} /></div>
          <div>
            <div className="brand-name">Maison de Livres</div>
            <div className="brand-tag">A little home for every story</div>
          </div>
        </div>
        <div className="landing-nav-actions">
          <ThemeSwitcher theme={theme} onChange={onThemeChange} compact />
          <button className="landing-login-button" onClick={onLogin}>Log in</button>
          <button className="primary-button" onClick={onSignup}>Create an account</button>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="eyebrow">YOUR PERSONAL READING SANCTUARY</div>
            <h1>Every story deserves<br />a beautiful <em>home.</em></h1>
            <p>
              Keep your favourite books close, follow your reading journey,
              and share the stories that stay with you.
            </p>
            <div className="landing-hero-actions">
              <button className="primary-button landing-primary" onClick={onSignup}>
                Begin your reading journey <ArrowRight size={16} />
              </button>
              <button className="landing-text-button" onClick={onLogin}>I already have an account</button>
            </div>
            <div className="landing-note"><Sparkles size={15} /> A quiet corner made for readers.</div>
          </div>

          <div className="landing-hero-art" aria-hidden="true">
            <div className="landing-circle" />
            <div className="landing-book landing-book-one" />
            <div className="landing-book landing-book-two" />
            <div className="landing-book landing-book-three" />
            <div className="landing-art-flower">✿</div>
            <div className="landing-art-note">read slowly,<br />live deeply</div>
          </div>
        </section>

        <section className="landing-features">
          <div className="landing-feature">
            <div className="landing-feature-icon"><Library size={20} /></div>
            <h2>Your library, beautifully organised</h2>
            <p>Save every book, track your progress, and remember what you loved.</p>
          </div>
          <div className="landing-feature">
            <div className="landing-feature-icon"><Heart size={20} /></div>
            <h2>A community of story lovers</h2>
            <p>Discover thoughtful recommendations from fellow readers.</p>
          </div>
          <div className="landing-feature">
            <div className="landing-feature-icon"><BookOpen size={20} /></div>
            <h2>A journal for your reading life</h2>
            <p>Keep favourite quotes, reflections, and little reading memories.</p>
          </div>
        </section>

        <section className="landing-how-it-works">
          <div className="landing-section-heading">
            <div className="eyebrow">MADE FOR YOUR READING LIFE</div>
            <h2>Everything you love about reading,<br />all in one beautiful place.</h2>
          </div>
          <div className="landing-steps">
            <div><span>01</span><h3>Build your shelf</h3><p>Add books you own, are reading, or dream of reading.</p></div>
            <div><span>02</span><h3>Follow your journey</h3><p>Update progress and watch your reading story grow.</p></div>
            <div><span>03</span><h3>Read and reflect</h3><p>Open available stories and keep favourite thoughts in your journal.</p></div>
          </div>
        </section>

        <section className="landing-quote">
          <Quote size={28} />
          <blockquote>“A room without books is like a body without a soul.”</blockquote>
          <p>— Cicero</p>
        </section>

        <section className="landing-community">
          <div>
            <div className="eyebrow">READ TOGETHER, EVEN APART</div>
            <h2>Find your next favourite story through another reader.</h2>
            <p>Share recommendations, celebrate the books you finish, and discover thoughtful stories from a warm community of readers.</p>
          </div>
          <button className="primary-button" onClick={onSignup}>Join the reading room <ArrowRight size={16} /></button>
        </section>

        <section className="landing-cta">
          <Sparkles size={22} />
          <h2>Your next chapter starts here.</h2>
          <p>Create your free reading space and make every story feel at home.</p>
          <button className="primary-button" onClick={onSignup}>Create your account <ArrowRight size={16} /></button>
        </section>
      </main>

      <footer className="landing-footer">
        <span>MAISON DE LIVRES</span>
        <span>Made for the love of stories ♡</span>
      </footer>
    </div>
  );
}
