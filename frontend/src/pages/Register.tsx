import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth.api";
import { apiErrorMessage } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import { usePageTitle } from "../hooks/usePageTitle";
import { ErrorNote } from "../components/ErrorNote";
import { AuthShell } from "../components/AuthShell";
import { validateName, validateEmail, validatePassword } from "../utils/validation";

export function Register() {
  usePageTitle("Create your account");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "STUDENT" as "STUDENT" | "INSTRUCTOR" });
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; password?: boolean }>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const nameError = validateName(form.name);
  const emailError = validateEmail(form.email);
  const passwordError = validatePassword(form.password);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (nameError || emailError || passwordError) return;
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
    <AuthShell
      eyebrow="Join Kalvi"
      title="Create your account"
      footer={
        <p className="mt-5 text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="font-semibold text-ink underline decoration-marigold decoration-2 underline-offset-2">Log in</Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {error && <ErrorNote message={error} />}
        <label className="block">
          <span className="eyebrow">Name</span>
          <input
            className={"field mt-1.5 " + (touched.name && nameError ? "field-invalid" : "")}
            autoComplete="name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            onBlur={() => setTouched(t => ({ ...t, name: true }))}
            aria-invalid={touched.name && !!nameError}
            aria-describedby="name-error"
            required
            autoFocus
          />
          {touched.name && nameError && <p id="name-error" className="field-error">{nameError}</p>}
        </label>
        <label className="block">
          <span className="eyebrow">Email</span>
          <input
            className={"field mt-1.5 " + (touched.email && emailError ? "field-invalid" : "")}
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            onBlur={() => setTouched(t => ({ ...t, email: true }))}
            aria-invalid={touched.email && !!emailError}
            aria-describedby="email-error"
            required
          />
          {touched.email && emailError && <p id="email-error" className="field-error">{emailError}</p>}
        </label>
        <label className="block">
          <span className="eyebrow">Password (8+ characters)</span>
          <input
            className={"field mt-1.5 " + (touched.password && passwordError ? "field-invalid" : "")}
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            onBlur={() => setTouched(t => ({ ...t, password: true }))}
            aria-invalid={touched.password && !!passwordError}
            aria-describedby="password-error"
            required
          />
          {touched.password && passwordError && <p id="password-error" className="field-error">{passwordError}</p>}
        </label>
        <fieldset>
          <legend className="eyebrow">I'm here to</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["STUDENT", "INSTRUCTOR"] as const).map(r => (
              <button
                type="button"
                key={r}
                onClick={() => setForm({ ...form, role: r })}
                aria-pressed={form.role === r}
                className={
                  "rounded-lg border px-3 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-150 " +
                  (form.role === r
                    ? "border-marigold bg-marigold/15 text-ink"
                    : "border-border text-muted hover:border-ink/25 hover:text-ink")
                }
              >
                {r === "STUDENT" ? "Learn" : "Teach"}
              </button>
            ))}
          </div>
        </fieldset>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
      </form>
    </AuthShell>
  );
}
