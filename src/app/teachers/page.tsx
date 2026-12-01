"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  UserPlus,
  Trash2,
  Mail,
  BookOpen,
  Phone,
  MapPin,
  Calendar,
  LayoutGrid,
  Table as TableIcon,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { cn } from "@/lib/utils";

type ViewMode = "table" | "cards";

interface Teacher {
  id: string;
  name: string;
  username: string;
  email: string;
  subject: string;
  status: "Active" | "Inactive";
  phone: string;
  gender: "Male" | "Female";
  birthday: string;
  address: string;
}

const initialTeachers: Teacher[] = [
  {
    id: "TCH-01",
    name: "Ahmed Hassan",
    username: "@ahmed.math",
    email: "ahmed.hassan@school.edu",
    subject: "Mathematics",
    status: "Active",
    phone: "+20 100 452 8810",
    gender: "Male",
    birthday: "May 14, 1988",
    address: "Cairo, Egypt",
  },
  {
    id: "TCH-02",
    name: "Mona Ibrahim",
    username: "@mona.physics",
    email: "mona.ibrahim@school.edu",
    subject: "Physics",
    status: "Active",
    phone: "+20 101 889 3421",
    gender: "Female",
    birthday: "September 22, 1991",
    address: "Giza, Egypt",
  },
  {
    id: "TCH-03",
    name: "Kareem Adel",
    username: "@kareem.eng",
    email: "kareem.adel@school.edu",
    subject: "English",
    status: "Active",
    phone: "+20 112 309 6745",
    gender: "Male",
    birthday: "January 09, 1989",
    address: "Alexandria, Egypt",
  },
  {
    id: "TCH-04",
    name: "Salma Mostafa",
    username: "@salma.bio",
    email: "salma.mostafa@school.edu",
    subject: "Biology",
    status: "Inactive",
    phone: "+20 109 614 5502",
    gender: "Female",
    birthday: "November 03, 1993",
    address: "Mansoura, Egypt",
  },
  {
    id: "TCH-05",
    name: "Omar Farouk",
    username: "@omar.cs",
    email: "omar.farouk@school.edu",
    subject: "Computer Science",
    status: "Active",
    phone: "+20 106 772 1938",
    gender: "Male",
    birthday: "July 18, 1990",
    address: "Zagazig, Egypt",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function TeachersTable() {
  const [teachers, setTeachers] = React.useState<Teacher[]>(initialTeachers);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [viewMode, setViewMode] = React.useState<ViewMode>("table");

  const filteredTeachers = React.useMemo(() => {
    return teachers.filter((teacher) => {
      const matchesStatus =
        statusFilter === "All" || teacher.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        teacher.name.toLowerCase().includes(q) ||
        teacher.username.toLowerCase().includes(q) ||
        teacher.subject.toLowerCase().includes(q) ||
        teacher.email.toLowerCase().includes(q) ||
        teacher.address.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [teachers, search, statusFilter]);

  function toggleStatus(id: string) {
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Active" ? "Inactive" : "Active" }
          : t
      )
    );
  }

  function deleteTeacher(id: string) {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-950 p-4 sm:p-6 text-slate-100 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Teachers</h2>
          <p className="text-sm text-slate-400">
            Total teachers: {filteredTeachers.length}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* View Mode Switcher (Table / Cards) */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-900/90 p-1"
            role="group"
            aria-label="Switch teachers view"
          >
            <button
              type="button"
              onClick={() => setViewMode("table")}
              title="Table View"
              aria-label="Table View"
              className={cn(
                "rounded-md p-2 transition-colors",
                viewMode === "table"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <TableIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              title="Cards View"
              aria-label="Cards View"
              className={cn(
                "rounded-md p-2 transition-colors",
                viewMode === "cards"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>

          <Link
            href="/teachers/add"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            <span>Add Teacher</span>
          </Link>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by teacher, subject, email, or city..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {(["All", "Active", "Inactive"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === status
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State or Data View */}
      {filteredTeachers.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 py-10 text-center text-sm text-slate-400">
          No teachers found matching your search.
        </div>
      ) : (
        <>
          {/* Desktop Table View (when viewMode === "table") */}
          {viewMode === "table" && (
            <div className="hidden md:block overflow-y-auto max-h-[calc(100vh-250px)] rounded-xl border border-slate-800 bg-slate-900/60">
              <Table className="min-w-full table-auto">
                <TableHeader className="bg-slate-900 sticky top-0 z-10">
                  <TableRow className="border-b border-slate-800 hover:bg-transparent">
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Full Name
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Subject & Email
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Status
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Phone Number
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Gender
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Birthday
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-left text-slate-300">
                      Address
                    </TableHead>
                    <TableHead className="py-3.5 px-4 text-right text-slate-300">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody className="divide-y divide-slate-800/80">
                  {filteredTeachers.map((teacher) => {
                    const initials = getInitials(teacher.name);

                    return (
                      <TableRow
                        key={teacher.id}
                        className="border-slate-800/80 hover:bg-slate-800/50 transition-colors"
                      >
                        <TableCell className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600/20 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
                              {initials}
                            </div>
                            <div>
                              <p className="font-medium text-white">
                                {teacher.name}
                              </p>
                              <p className="text-xs text-slate-400">
                                {teacher.username}
                              </p>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="py-3.5 px-4">
                          <div className="space-y-1">
                            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
                              <BookOpen className="h-3.5 w-3.5" />
                              {teacher.subject}
                            </p>
                            <p className="flex items-center gap-1.5 text-xs text-slate-400">
                              <Mail className="h-3.5 w-3.5" />
                              {teacher.email}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => toggleStatus(teacher.id)}
                            title="Click to toggle status"
                            className={cn(
                              "px-2.5 py-0.5 text-xs font-medium rounded-full border transition-colors",
                              teacher.status === "Inactive"
                                ? "bg-rose-500/15 text-rose-300 border-rose-500/30 hover:bg-rose-500/25"
                                : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25"
                            )}
                          >
                            {teacher.status}
                          </button>
                        </TableCell>

                        <TableCell className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                          {teacher.phone}
                        </TableCell>

                        <TableCell className="py-3.5 px-4 text-slate-300">
                          {teacher.gender}
                        </TableCell>

                        <TableCell className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                          {teacher.birthday}
                        </TableCell>

                        <TableCell className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                          {teacher.address}
                        </TableCell>

                        <TableCell className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => deleteTeacher(teacher.id)}
                            aria-label={`Delete ${teacher.name}`}
                            className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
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
          )}

          {/* Cards View (always on mobile < md, or when viewMode === "cards") */}
          <div
            className={cn(
              "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
              viewMode === "table" ? "md:hidden" : "grid"
            )}
          >
            {filteredTeachers.map((teacher) => {
              const initials = getInitials(teacher.name);

              return (
                <div
                  key={teacher.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600/20 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-white truncate">
                            {teacher.name}
                          </h3>
                          <p className="text-xs text-slate-400 truncate">
                            {teacher.username} • {teacher.gender}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleStatus(teacher.id)}
                        title="Click to toggle status"
                        className={cn(
                          "px-2.5 py-0.5 text-xs font-medium rounded-full border transition-colors shrink-0",
                          teacher.status === "Inactive"
                            ? "bg-rose-500/15 text-rose-300 border-rose-500/30 hover:bg-rose-500/25"
                            : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25"
                        )}
                      >
                        {teacher.status}
                      </button>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-300">
                      <p className="flex items-center gap-2 font-medium text-indigo-300">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>{teacher.subject}</span>
                      </p>
                      <p className="flex items-center gap-2 text-slate-400 break-all">
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                        <span>{teacher.email}</span>
                      </p>
                      <p className="flex items-center gap-2 text-slate-300">
                        <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>{teacher.phone}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                    <div className="space-y-0.5">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{teacher.address}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        <span>{teacher.birthday}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteTeacher(teacher.id)}
                      aria-label={`Delete ${teacher.name}`}
                      className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}