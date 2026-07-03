import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth.api";
import { apiErrorMessage } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import { ErrorNote } from "../components/ErrorNote";

export function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "STUDENT" as "STUDENT" | "INSTRUCTOR" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const { token, user } = await authApi.register(form);
      login(token, user);
      navigate(user.role === "STUDENT" ? "/" : "/teach");
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <p className="eyebrow text-khaki">Join Kalvi</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold">Create your account</h1>
      <form onSubmit={onSubmit} className="card mt-8 space-y-4 p-6">
        {error && <ErrorNote message={error} />}
        <label className="block">
          <span className="eyebrow text-ink/60">Name</span>
          <input className="field mt-1" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required autoFocus />
        </label>
        <label className="block">
          <span className="eyebrow text-ink/60">Email</span>
          <input className="field mt-1" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label className="block">
          <span className="eyebrow text-ink/60">Password (8+ characters)</span>
          <input className="field mt-1" type="password" minLength={8} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        </label>
        <fieldset>
          <legend className="eyebrow text-ink/60">I'm here to</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["STUDENT", "INSTRUCTOR"] as const).map(r => (
              <button
                type="button"
                key={r}
                onClick={() => setForm({ ...form, role: r })}
                className={
                  "border-2 px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors " +
                  (form.role === r ? "border-ink bg-marigold" : "border-ink/30 hover:border-ink")
                }
              >
                {r === "STUDENT" ? "Learn" : "Teach"}
              </button>
            ))}
          </div>
        </fieldset>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
      </form>
      <p className="mt-4 text-sm text-khaki">
        Already have an account? <Link to="/login" className="font-semibold text-ink underline decoration-marigold decoration-2">Log in</Link>
      </p>
    </main>
  );
}
