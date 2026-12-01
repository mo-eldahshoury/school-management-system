import Link from "next/link";

const teachers = [
  { id: 1, name: "Ahmed Hassan", subject: "Mathematics", email: "ahmed@school.edu" },
  { id: 2, name: "Mona Ibrahim", subject: "Physics", email: "mona@school.edu" },
];

export default function ViewTeachersPage() {
  return (
    <div className="p-6 space-y-6 text-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">View Teachers</h1>
          <p className="text-sm text-slate-400">List of registered teachers</p>
        </div>
        <Link
          href="/teachers/add"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Add Teacher
        </Link>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {teachers.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-medium">{t.name}</td>
                <td className="px-4 py-3 text-slate-300">{t.subject}</td>
                <td className="px-4 py-3 text-slate-400">{t.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}