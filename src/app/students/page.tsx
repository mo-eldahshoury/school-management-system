"use client";

import * as React from "react";
import {
  Search,
  UserPlus,
  Trash2,
  X,
  LayoutList,
  LayoutGrid,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getStudents,
} from "@/modules/students/api/getStudent";
import { addStudent } from "@/modules/students/api/addStudent";
import {
  deleteStudent,
  toggleStudentStatus,
} from "@/modules/students/api/uptadeStudent";
import { StudentForm } from "@/modules/students/components/StudentForm";
import { StudentCard } from "@/modules/students/components/StudentCard";
import type {
  CreateStudentInput,
  Student,
  StudentStatus,
} from "@/modules/students/types";
import { cn } from "@/lib/utils";

function getInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function StudentsPage() {
  const [students, setStudents] = React.useState<Student[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"All" | StudentStatus>("All");
  const [viewMode, setViewMode] = React.useState<"table" | "cards">("table");
  const [isAddOpen, setIsAddOpen] = React.useState(false);

  const loadStudents = React.useCallback(async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const filteredStudents = React.useMemo(() => {
    return students.filter((student) => {
      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        student.fullName.toLowerCase().includes(q) ||
        student.username.toLowerCase().includes(q) ||
        student.grade.toLowerCase().includes(q) ||
        student.parents.toLowerCase().includes(q) ||
        student.phoneNumber.toLowerCase().includes(q) ||
        student.address.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [students, search, statusFilter]);

  async function handleCreateStudent(input: CreateStudentInput) {
    const created = await addStudent(input);
    setStudents((prev) => [created, ...prev]);
    setIsAddOpen(false);
  }

  async function handleToggleStatus(id: string) {
    const updated = await toggleStudentStatus(id);
    if (!updated) return;
    setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)));
  }

  async function handleDeleteStudent(id: string) {
    const ok = await deleteStudent(id);
    if (!ok) return;
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 text-slate-100">
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Students
          </h1>
          <p className="text-sm text-slate-400">
            Manage enrolled students, guardians, and status ({filteredStudents.length} shown)
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* View Mode Toggle */}
          <div className="inline-flex rounded-lg border border-slate-800 bg-[#0d1322] p-1">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              title="Table view"
              aria-label="Table view"
              className={cn(
                "rounded-md p-1.5 transition-colors",
                viewMode === "table"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:text-white"
              )}
            >
              <LayoutList className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              title="Cards view"
              aria-label="Cards view"
              className={cn(
                "rounded-md p-1.5 transition-colors",
                viewMode === "cards"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:text-white"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 shadow-sm transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-800/90 bg-[#0d1322] p-4">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student, parent, grade, or address..."
            className="w-full rounded-lg border border-slate-800 bg-[#070b14] pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Active", "Inactive"] as const).map((itemStatus) => (
            <button
              key={itemStatus}
              type="button"
              onClick={() => setStatusFilter(itemStatus)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === itemStatus
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800/90 text-slate-300 hover:bg-slate-700"
              )}
            >
              {itemStatus}
            </button>
          ))}
        </div>
      </div>

      {/* Content: Table or Cards */}
      {loading ? (
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-10 text-center text-sm text-slate-400">
          Loading students...
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-10 text-center text-sm text-slate-400">
          No students match your current search or filter.
        </div>
      ) : (
        <>
          {/* Desktop Table View (when viewMode === "table") */}
          {viewMode === "table" && (
            <div className="hidden md:block rounded-xl border border-slate-800/90 bg-[#0d1322] shadow-sm overflow-hidden">
              <div className="overflow-x-auto max-h-[calc(100vh-280px)]">
                <Table className="min-w-full table-auto">
                  <TableHeader className="bg-[#11192d] sticky top-0 z-10">
                    <TableRow className="border-b border-slate-800/80 hover:bg-transparent">
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Full Name
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Grade
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Status
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone Number
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Parents
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Gender
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Birthday
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Address
                      </TableHead>
                      <TableHead className="py-3.5 px-5 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody className="divide-y divide-slate-800/60 text-sm">
                    {filteredStudents.map((student) => {
                      const initials = getInitials(student.fullName);

                      return (
                        <TableRow
                          key={student.id}
                          className="border-slate-800/60 hover:bg-slate-800/35 transition-colors"
                        >
                          <TableCell className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-xs font-semibold text-indigo-300 border border-indigo-500/25">
                                {initials}
                              </div>
                              <div>
                                <p className="font-medium text-slate-100">
                                  {student.fullName}
                                </p>
                                <p className="text-xs text-slate-400">
                                  {student.username}
                                </p>
                              </div>
                            </div>
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-xs font-medium text-indigo-300 whitespace-nowrap">
                            {student.grade}
                          </TableCell>

                          <TableCell className="py-3.5 px-5">
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(student.id)}
                              title="Click to toggle status"
                              className={cn(
                                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors",
                                student.status === "Active"
                                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20"
                                  : "bg-rose-500/10 text-rose-300 border-rose-500/25 hover:bg-rose-500/20"
                              )}
                            >
                              {student.status}
                            </button>
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                            {student.phoneNumber}
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                            {student.parents}
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-slate-300">
                            {student.gender}
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-slate-400 whitespace-nowrap">
                            {student.birthday}
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                            {student.address}
                          </TableCell>

                          <TableCell className="py-3.5 px-5 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteStudent(student.id)}
                              aria-label={`Delete ${student.fullName}`}
                              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Cards View (always on mobile < md, or when viewMode === "cards") */}
          <div
            className={cn(
              "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
              viewMode === "table" ? "md:hidden" : "grid"
            )}
          >
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDeleteStudent}
              />
            ))}
          </div>
        </>
      )}

      {/* Add Student Modal using StudentForm */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl relative my-8">
            <div className="flex items-center justify-between rounded-t-2xl border-x border-t border-slate-800/90 bg-[#0d1322] px-6 sm:px-8 pt-6 pb-2">
              <div>
                <h2 className="text-xl font-bold text-white">Add Student</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Create a new student record
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="[&>form]:rounded-t-none [&>form]:border-t-0 [&>form]:pt-4">
              <StudentForm
                onSubmit={handleCreateStudent}
                onCancel={() => setIsAddOpen(false)}
                submitLabel="Save Student"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}