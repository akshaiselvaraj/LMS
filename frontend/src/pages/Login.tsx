import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth.api";
import { apiErrorMessage } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import { usePageTitle } from "../hooks/usePageTitle";
import { ErrorNote } from "../components/ErrorNote";
import { AuthShell } from "../components/AuthShell";
import { validateEmail } from "../utils/validation";

export function Login() {
  usePageTitle("Log in");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const emailError = validateEmail(email);
  const passwordError = password.length === 0 ? "Password is required" : undefined;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (emailError || passwordError) return;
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
    <AuthShell
      eyebrow="Welcome back"
      title="Log in"
      footer={
        <p className="mt-5 text-center text-sm text-muted">
          New here? <Link to="/register" className="font-semibold text-ink underline decoration-marigold decoration-2 underline-offset-2">Create an account</Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {error && <ErrorNote message={error} />}
        <label className="block">
          <span className="eyebrow">Email</span>
          <input
            className={"field mt-1.5 " + (touched.email && emailError ? "field-invalid" : "")}
            type="email"
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onBlur={() => setTouched(t => ({ ...t, email: true }))}
            aria-invalid={touched.email && !!emailError}
            aria-describedby="email-error"
            required
            autoFocus
          />
          {touched.email && emailError && <p id="email-error" className="field-error">{emailError}</p>}
        </label>
        <label className="block">
          <span className="eyebrow">Password</span>
          <input
            className={"field mt-1.5 " + (touched.password && passwordError ? "field-invalid" : "")}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={() => setTouched(t => ({ ...t, password: true }))}
            aria-invalid={touched.password && !!passwordError}
            aria-describedby="password-error"
            required
          />
          {touched.password && passwordError && <p id="password-error" className="field-error">{passwordError}</p>}
        </label>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
      </form>
    </AuthShell>
  );
}
