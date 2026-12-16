import { useState } from "react";
import { ArrowLeft, BookOpen, Eye, EyeOff } from "lucide-react";

export default function Signup({ onBack, onLogin, onSignup }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = await onSignup({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password
    });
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
          <div className="eyebrow">CREATE YOUR SPACE</div>
          <h1>A beautiful home for<br /><em>all your stories.</em></h1>
          <p>Create your account and begin your personal reading journey.</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <label>Your name<input value={name} onChange={event => setName(event.target.value)} placeholder="How should we call you?" required /></label>
          <label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
          <label>Password
            <div className="password-field">
              <input type={showPassword ? "text" : "password"} value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 8 characters" minLength="8" required />
              <button type="button" onClick={() => setShowPassword(current => !current)} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          <label>Confirm password
            <div className="password-field">
              <input type={showPassword ? "text" : "password"} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} placeholder="Enter your password again" minLength="8" required />
              <button type="button" onClick={() => setShowPassword(current => !current)} aria-label={showPassword ? "Hide passwords" : "Show passwords"}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          {error && <div className="auth-error">{error}</div>}
          <button className="primary-button auth-submit" type="submit">Create my account</button>
        </form>

        <p className="auth-switch">Already have an account? <button onClick={onLogin}>Log in</button></p>
      </div>
      <div className="auth-decoration" aria-hidden="true">“One book at a time...”</div>
    </div>
  );
}
