import { useAdminUsers } from "../queries/admin.queries";
import { SkeletonTableRows, SkeletonCards } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { usePageTitle } from "../hooks/usePageTitle";
import { formatDate } from "../utils/format";

const roleStyle: Record<string, string> = {
  ADMIN: "pill-danger",
  INSTRUCTOR: "pill-accent",
  STUDENT: "pill-muted",
};

export function AdminUsers() {
  usePageTitle("Users");
  const { data: users, isLoading, isError, refetch } = useAdminUsers();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="eyebrow">Admin</p>
      <h1 className="mt-1 font-display text-fluid-3xl font-extrabold tracking-tight text-ink">Users</h1>

      {isLoading && (
        <div className="mt-8">
          <div className="card hidden overflow-hidden md:block">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-border"><SkeletonTableRows /></tbody>
            </table>
          </div>
          <div className="md:hidden"><SkeletonCards /></div>
        </div>
      )}
      {isError && (
        <div className="mt-8">
          <ErrorState message="Couldn't load users.">
            <button className="btn-primary" onClick={() => refetch()}>Try again</button>
          </ErrorState>
        </div>
      )}

      {users && users.length === 0 && (
        <div className="mt-8">
          <EmptyState variant="users" title="No users yet" subtitle="Accounts will show up here as people join Kalvi." />
        </div>
      )}

      {users && users.length > 0 && (
        <>
          {/* Desktop / tablet table */}
          <div className="card mt-8 hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted">Name</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted">Email</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted">Role</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted">Courses</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted">Enrollments</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map(u => (
                  <tr key={u.id} className="transition-colors hover:bg-surface2">
                    <td className="px-4 py-3 font-medium text-ink">{u.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={roleStyle[u.role]}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink">{u._count.courses}</td>
                    <td className="px-4 py-3 font-mono text-xs text-ink">{u._count.enrollments}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted">{formatDate(u.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <ul className="mt-8 space-y-4 md:hidden">
            {users.map(u => (
              <li key={u.id} className="card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-semibold text-ink">{u.name}</p>
                    <p className="mt-0.5 break-all font-mono text-xs text-muted">{u.email}</p>
                  </div>
                  <span className={"shrink-0 " + roleStyle[u.role]}>{u.role}</span>
                </div>
                <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3 font-mono text-xs text-muted">
                  <div>
                    <dt className="uppercase">Courses</dt>
                    <dd className="mt-0.5 text-ink">{u._count.courses}</dd>
                  </div>
                  <div>
                    <dt className="uppercase">Enrolled</dt>
                    <dd className="mt-0.5 text-ink">{u._count.enrollments}</dd>
                  </div>
                  <div>
                    <dt className="uppercase">Joined</dt>
                    <dd className="mt-0.5 text-ink">{formatDate(u.createdAt)}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
