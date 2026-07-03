import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { courseGradient } from "../utils/gradient";
import type { Role } from "../utils/types";

const linkCls = ({ isActive }: { isActive: boolean }) =>
  "nav-link " + (isActive ? "nav-link-active" : "");

function navItems(role?: Role) {
  return [
    { to: "/", label: "Courses", end: true, show: true },
    { to: "/my-learning", label: "My learning", end: false, show: role === "STUDENT" },
    { to: "/teach", label: "Teach", end: false, show: role === "INSTRUCTOR" || role === "ADMIN" },
    { to: "/admin/users", label: "Users", end: false, show: role === "ADMIN" },
  ].filter(item => item.show);
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M20 14.3A8.5 8.5 0 1 1 9.7 4a7 7 0 0 0 10.3 10.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={"flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-surface2 hover:text-ink " + className}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function AvatarMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!user) return null;
  const initials = user.name.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2.5 transition-colors duration-200 hover:bg-surface2"
      >
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold text-chalk"
          style={{ backgroundImage: courseGradient(user.name) }}
          aria-hidden="true"
        >
          {initials}
        </span>
        <span className="hidden text-sm font-medium text-ink sm:inline">{user.name.split(" ")[0]}</span>
        <svg viewBox="0 0 24 24" fill="none" className={"h-3.5 w-3.5 text-muted transition-transform duration-200 " + (open ? "rotate-180" : "")} aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-56 origin-top-right animate-pop-in rounded-xl border border-border bg-surface p-1.5 shadow-popover">
          <div className="px-3 py-2.5">
            <p className="truncate text-sm font-medium text-ink">{user.name}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
            <span className="pill-accent mt-2">{user.role}</span>
          </div>
          <div className="my-1 h-px bg-border" />
          <button
            type="button"
            role="menuitem"
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-vermilion transition-colors duration-150 hover:bg-vermilion/10"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusable?.[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = navItems(user?.role);

  return (
    <>
    <header className="glass sticky top-0 z-40 border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Primary">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-extrabold tracking-tight text-ink">Kalvi</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-marigold sm:inline">கல்வி · learn</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {items.map(item => (
            <NavLink key={item.to} to={item.to} className={linkCls} end={item.end}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user ? (
            <AvatarMenu />
          ) : (
            <div className="ml-1 flex items-center gap-2">
              <Link to="/login" className="nav-link">Log in</Link>
              <Link to="/register" className="btn-primary !px-4 !py-2 text-sm">Join free</Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full text-ink transition-colors hover:bg-surface2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(v => !v)}
          >
            <span className={"h-0.5 w-5 rounded-full bg-current transition-transform duration-200 " + (open ? "translate-y-2 rotate-45" : "")} />
            <span className={"h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 " + (open ? "opacity-0" : "")} />
            <span className={"h-0.5 w-5 rounded-full bg-current transition-transform duration-200 " + (open ? "-translate-y-2 -rotate-45" : "")} />
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile slide-in drawer */}
      <div
        className={"fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm transition-opacity duration-300 md:hidden " + (open ? "opacity-100" : "pointer-events-none opacity-0")}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        className={
          "fixed inset-y-0 right-0 z-50 flex w-[82vw] max-w-xs flex-col border-l border-border bg-surface px-5 py-6 shadow-lift transition-transform duration-300 ease-smooth md:hidden " +
          (open ? "translate-x-0" : "translate-x-full")
        }
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-extrabold text-ink">Kalvi</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface2 hover:text-ink"
          >
            ✕
          </button>
        </div>

        {user && (
          <div className="mt-6 flex items-center gap-3 rounded-xl bg-surface2 p-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-chalk"
              style={{ backgroundImage: courseGradient(user.name) }}
              aria-hidden="true"
            >
              {user.name.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{user.name}</p>
              <span className="pill-accent mt-1">{user.role}</span>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-1">
          {items.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                "rounded-xl px-4 py-3 font-display text-base font-semibold transition-colors " +
                (isActive ? "bg-marigold text-ink" : "text-ink hover:bg-surface2")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="mt-auto border-t border-border pt-4">
          {user ? (
            <button type="button" onClick={logout} className="btn-danger-ghost w-full">
              Log out
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/register" className="btn-primary w-full">Join free</Link>
              <Link to="/login" className="btn-ghost w-full">Log in</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
