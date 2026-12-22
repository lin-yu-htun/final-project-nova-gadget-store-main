import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function SignUp() {
  // TODO 1: Initialize form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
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

    if (form.name.trim() === "") {
      setError("Please enter your full name.");
      return;
    }

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setSuccess("Form submitted successfully!");

    console.log({
      name: form.name,
      email: form.email,
    });

    setForm({
      name: "",
      email: "",
      password: "",
      confirm: "",
    });
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <h1>Create Account</h1>

        <p className="auth-sub">Join NovaTech and shop the future today.</p>

        {/* TODO 5: Display error message */}
        {error && <div className="form-error">{error}</div>}

        {/* Display success message */}
        {success && <div className="form-success">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <label>
            <span>Full name</span>

            {/* TODO 6 */}
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Doe"
            />
          </label>

          <label>
            <span>Email</span>

            {/* TODO 7 */}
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

            {/* TODO 8 */}
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </label>

          <label>
            <span>Confirm password</span>

            {/* TODO 9 */}
            <input
              name="confirm"
              type="password"
              value={form.confirm}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </label>

          <button type="submit" className="btn-primary">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already a member? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </section>
  );
}

export default SignUp;
