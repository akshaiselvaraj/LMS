import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const linkCls = ({ isActive }: { isActive: boolean }) =>
  "eyebrow px-3 py-2 transition-colors " +
  (isActive ? "text-marigold" : "text-chalkdim hover:text-chalk");

export function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="bg-board border-b-4 border-marigold">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-extrabold text-chalk">Kalvi</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-marigold">கல்வி · learn</span>
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" className={linkCls} end>Courses</NavLink>
          {user?.role === "STUDENT" && <NavLink to="/my-learning" className={linkCls}>My learning</NavLink>}
          {(user?.role === "INSTRUCTOR" || user?.role === "ADMIN") && (
            <NavLink to="/teach" className={linkCls}>Teach</NavLink>
          )}
          {user?.role === "ADMIN" && <NavLink to="/admin/users" className={linkCls}>Users</NavLink>}
          {user ? (
            <div className="ml-3 flex items-center gap-3">
              <span className="hidden font-mono text-xs text-chalkdim sm:inline">{user.name}</span>
              <button onClick={logout} className="btn-primary !px-4 !py-1.5 text-xs">Log out</button>
            </div>
          ) : (
            <div className="ml-3 flex items-center gap-2">
              <Link to="/login" className="eyebrow px-3 py-2 text-chalkdim hover:text-chalk">Log in</Link>
              <Link to="/register" className="btn-primary !px-4 !py-1.5 text-xs">Join free</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
