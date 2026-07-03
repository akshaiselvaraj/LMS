import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth.api";
import { apiErrorMessage } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import { ErrorNote } from "../components/ErrorNote";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const { token, user } = await authApi.login({ email, password });
      login(token, user);
      navigate(user.role === "STUDENT" ? "/my-learning" : user.role === "ADMIN" ? "/admin/users" : "/teach");
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <p className="eyebrow text-khaki">Welcome back</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold">Log in</h1>
      <form onSubmit={onSubmit} className="card mt-8 space-y-4 p-6">
        {error && <ErrorNote message={error} />}
        <label className="block">
          <span className="eyebrow text-ink/60">Email</span>
          <input className="field mt-1" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoFocus />
        </label>
        <label className="block">
          <span className="eyebrow text-ink/60">Password</span>
          <input className="field mt-1" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </label>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
      </form>
      <p className="mt-4 text-sm text-khaki">
        New here? <Link to="/register" className="font-semibold text-ink underline decoration-marigold decoration-2">Create an account</Link>
      </p>
    </main>
  );
}
