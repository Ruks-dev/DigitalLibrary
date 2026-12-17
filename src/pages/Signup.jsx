import { useState } from "react";
import { ArrowLeft, BookOpen, Eye, EyeOff } from "lucide-react";
import ThemeSwitcher from "../components/common/ThemeSwitcher";

export default function Signup({
  onBack,
  onLogin,
  onSignup,
  theme,
  onThemeChange,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const result = await onSignup({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });
      if (!result.success) setError(result.message);
    } catch (submitError) {
      setError(submitError.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <button className="auth-back-button" type="button" onClick={onBack}>
        <ArrowLeft size={16} /> Back to home
      </button>
      <div className="auth-top-actions">
        <ThemeSwitcher
          theme={theme}
          onChange={onThemeChange}
          compact
        />
      </div>

      <main className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">
            <BookOpen size={19} strokeWidth={1.5} />
          </div>
          <div>
            <div className="brand-name">Maison de Livres</div>
            <div className="brand-tag">A little home for every story</div>
          </div>
        </div>

        <div className="auth-heading">
          <div className="eyebrow">CREATE YOUR SPACE</div>
          <h1>
            A beautiful home for
            <br />
            <em>all your stories.</em>
          </h1>
          <p>Create your account and begin your personal reading journey.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="How should we call you?"
              autoComplete="name"
              required
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide passwords" : "Show passwords"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          <label>
            Confirm password
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Enter your password again"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}
          <button
            className="primary-button auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create my account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onLogin}>
            Log in
          </button>
        </p>
      </main>
      <div className="auth-decoration" aria-hidden="true">
        “One book at a time...”
      </div>
    </div>
  );
}
