import React, { useState } from "react";

export default function Login({ onBack, onSignup, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const result = await onLogin({ email, password });

    if (!result.success) {
      setError(result.message);
    }
  } catch (error) {
    setError(error.message || "Login failed. Please try again.");
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="auth-container">
      <h1>Welcome Back</h1>
      <p>Sign in to Maison de Livres</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <p>
        Don't have an account?
        <button type="button" onClick={onSignup}>
          Sign up
        </button>
      </p>

      <button type="button" onClick={onBack}>
        Back
      </button>
    </div>
  );
}