import { useAdminUsers } from "../queries/admin.queries";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";

const roleStyle: Record<string, string> = {
  ADMIN: "border-vermilion text-vermilion",
  INSTRUCTOR: "border-ink bg-marigold",
  STUDENT: "border-ink/30 text-khaki",
};

export function AdminUsers() {
  const { data: users, isLoading, isError } = useAdminUsers();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <p className="eyebrow text-khaki">Admin</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold">Users</h1>

      {isLoading && <Spinner label="Fetching users" />}
      {isError && <ErrorNote message="Couldn't load users." />}

      {users && (
        <div className="mt-8 overflow-x-auto border-2 border-ink bg-chalk shadow-slate">
          <table className="w-full text-left text-sm">
            <thead className="border-b-2 border-ink bg-board text-chalk">
              <tr>
                <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider">Courses</th>
                <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider">Enrollments</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-ink/10">
              {users.map(u => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 font-mono text-xs">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={"border-2 px-2 py-0.5 font-mono text-[10px] uppercase " + roleStyle[u.role]}>{u.role}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{u._count.courses}</td>
                  <td className="px-4 py-3 font-mono text-xs">{u._count.enrollments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
