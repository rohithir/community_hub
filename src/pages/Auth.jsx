import { useState } from "react";
import { Handshake } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Auth() {
  const [register, setRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (register) {
        if (!name.trim()) {
          throw new Error("Please enter your name.");
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: name.trim(),
            },
          },
        });

        if (error) throw error;

        if (!data.session) {
          setMessage(
            "Check your email to confirm your account."
          );
          setRegister(false);
          setPassword("");
        }
      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (error) throw error;
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="modal auth-card">
        <div className="auth-brand">
          <div className="brand-icon">
            <Handshake size={28} />
          </div>
          <h1>CommunityHub</h1>
          <p>Connect. Help. Empower.</p>
        </div>

        <h2>
          {register ? "Create your account" : "Welcome back"}
        </h2>

        <p className="auth-subtitle">
          {register
            ? "Become a part of your community."
            : "Sign in to connect with your community."}
        </p>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        {message && (
          <div className="auth-success" role="status">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {register && (
            <>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                maxLength={80}
                required
              />
            </>
          )}

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            minLength={6}
            required
          />

          <button
            type="submit"
            className="primary-btn auth-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : register
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>

        <p className="auth-switch">
          {register
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            disabled={loading}
            onClick={() => {
              setRegister(!register);
              setError("");
              setMessage("");
            }}
          >
            {register ? "Sign In" : "Register"}
          </button>
        </p>
      </section>
    </div>
  );
}