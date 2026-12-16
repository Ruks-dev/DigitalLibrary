import { useState } from "react";
import { ArrowLeft, BookOpen, Eye, EyeOff } from "lucide-react";

export default function Login({ onBack, onSignup, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");

    const result = await onLogin({ email: email.trim().toLowerCase(), password });
    if (!result.success) setError(result.message);
  }

  return (
    <div className="auth-page">
      <button className="auth-back-button" onClick={onBack}><ArrowLeft size={16} /> Back to home</button>
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark"><BookOpen size={19} strokeWidth={1.5} /></div>
          <div><div className="brand-name">Maison de Livres</div><div className="brand-tag">A little home for every story</div></div>
        </div>
        <div className="auth-heading">
          <div className="eyebrow">WELCOME BACK</div>
          <h1>Return to your<br /><em>reading sanctuary.</em></h1>
          <p>Log in to open your library and continue your story.</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
          <label>Password
            <div className="password-field">
              <input type={showPassword ? "text" : "password"} value={password} onChange={event => setPassword(event.target.value)} placeholder="Enter your password" required />
              <button type="button" onClick={() => setShowPassword(current => !current)} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          {error && <div className="auth-error">{error}</div>}
          <button className="primary-button auth-submit" type="submit">Log in to my library</button>
        </form>

        <p className="auth-switch">New to Maison de Livres? <button onClick={onSignup}>Create an account</button></p>
      </div>
      <div className="auth-decoration" aria-hidden="true">“A reader lives a thousand lives...”</div>
    </div>
  );
}
