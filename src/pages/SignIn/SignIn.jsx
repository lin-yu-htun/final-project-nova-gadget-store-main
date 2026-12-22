import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function SignIn() {
  // TODO 1: Initialize form state
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // TODO 2: Initialize error and success state
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // TODO 3: Handle input changes
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setSuccess("");
  }

  // TODO 4: Validate form data
  function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSuccess("Form submitted successfully!");

    console.log({
      email: form.email,
    });

    setForm({
      email: "",
      password: "",
    });
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <h1>Welcome Back</h1>

        <p className="auth-sub">Sign in to your NovaTech account.</p>

        {/* TODO 5: Display error message */}
        {error && <div className="form-error">{error}</div>}

        {/* Display success message */}
        {success && <div className="form-success">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <label>
            <span>Email</span>

            {/* TODO 6 */}
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>

          <label>
            <span>Password</span>

            {/* TODO 7 */}
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </label>

          <button type="submit" className="btn-primary">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </section>
  );
}

export default SignIn;
