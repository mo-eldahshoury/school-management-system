"use client";

import * as React from "react";
import Link from "next/link";
import {
    Search,
    ArrowLeft,
    Trash2,
    Phone,
    MapPin,
    Users,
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
} from "@/components/ui/table";
import { getStudents } from "../api/getStudent";
import {
    deleteStudent,
    toggleStudentStatus,
} from "../api/uptadeStudent";
import type { Student } from "../types";
import { cn } from "@/lib/utils";

type ViewMode = "table" | "cards";

export type StudentsSubMode =
    | "list"
    | "active"
    | "archive"
    | "parents"
    | "attendance";

interface StudentsSubViewProps {
    mode: StudentsSubMode;
    title: string;
    description: string;
}

export function StudentsSubView({
    mode,
    title,
    description,
}: StudentsSubViewProps) {
    const [students, setStudents] = React.useState<Student[]>([]);
    const [search, setSearch] = React.useState("");
    const [viewMode, setViewMode] = React.useState<ViewMode>("table");

    React.useEffect(() => {
        getStudents().then(setStudents);
    }, []);

    const filteredByMode = React.useMemo(() => {
        if (mode === "active") {
            return students.filter((s) => s.status === "Active");
        }
        if (mode === "archive") {
            return students.filter((s) => s.status === "Inactive");
        }
        return students;
    }, [students, mode]);

    const visibleStudents = React.useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return filteredByMode;
        return filteredByMode.filter(
            (s) =>
                s.fullName.toLowerCase().includes(q) ||
                s.parents.toLowerCase().includes(q) ||
                s.grade.toLowerCase().includes(q) ||
                s.phoneNumber.toLowerCase().includes(q)
        );
    }, [filteredByMode, search]);

    async function handleToggle(id: string) {
        const updated = await toggleStudentStatus(id);
        if (!updated) return;
        setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)));
    }

    async function handleDelete(id: string) {
        const ok = await deleteStudent(id);
        if (!ok) return;
        setStudents((prev) => prev.filter((s) => s.id !== id));
    }

    return (
        <div className="p-4 sm:p-6 space-y-6 text-slate-100">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                        {title}
                    </h1>
                    <p className="text-sm text-slate-400">
                        {description} ({visibleStudents.length} shown)
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    {/* View Mode Switcher (Table / Cards) */}
                    <div
                        className="inline-flex items-center rounded-lg border border-slate-800 bg-[#0d1322] p-1"
                        role="group"
                        aria-label="Switch students sub-view"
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
                        href="/students"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0d1322] px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors w-fit"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>All Students</span>
                    </Link>
                </div>
            </div>

            {/* Search Bar */}
            <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] px-5 py-4">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="w-full rounded-lg border border-slate-800 bg-[#070b14] pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                </div>
            </div>

            {/* Empty State or Data View */}
            {visibleStudents.length === 0 ? (
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] py-10 text-center text-sm text-slate-400">
                    No records found for {title}.
                </div>
            ) : (
                <>
                    {/* Desktop Table View (when viewMode === "table") */}
                    {viewMode === "table" && (
                        <div className="hidden md:block rounded-xl border border-slate-800/90 bg-[#0d1322] overflow-hidden">
                            <div className="overflow-x-auto">
                                <Table className="min-w-full table-auto">
                                    <TableHeader className="bg-[#11192d]">
                                        <TableRow className="border-b border-slate-800/80 hover:bg-transparent">
                                            <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                Student
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                Grade
                                            </TableHead>
                                            {mode === "parents" ? (
                                                <>
                                                    <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                        Parents / Guardian
                                                    </TableHead>
                                                    <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                        Phone Number
                                                    </TableHead>
                                                    <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                        Address
                                                    </TableHead>
                                                </>
                                            ) : (
                                                <>
                                                    <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                        Status
                                                    </TableHead>
                                                    <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                        Parents
                                                    </TableHead>
                                                    <TableHead className="py-3.5 px-5 text-xs font-semibold uppercase text-slate-400">
                                                        Phone
                                                    </TableHead>
                                                </>
                                            )}
                                            <TableHead className="py-3.5 px-5 text-right text-xs font-semibold uppercase text-slate-400">
                                                Action
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>

                                    <TableBody className="divide-y divide-slate-800/60 text-sm">
                                        {visibleStudents.map((student) => (
                                            <TableRow
                                                key={student.id}
                                                className="border-slate-800/60 hover:bg-slate-800/35"
                                            >
                                                <TableCell className="py-3.5 px-5 font-medium text-white">
                                                    {student.fullName}
                                                    <span className="block text-xs text-slate-400">
                                                        {student.username}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="py-3.5 px-5 text-xs font-medium text-indigo-300">
                                                    {student.grade}
                                                </TableCell>

                                                {mode === "parents" ? (
                                                    <>
                                                        <TableCell className="py-3.5 px-5 text-slate-200">
                                                            {student.parents}
                                                        </TableCell>
                                                        <TableCell className="py-3.5 px-5 text-slate-300">
                                                            {student.phoneNumber}
                                                        </TableCell>
                                                        <TableCell className="py-3.5 px-5 text-slate-300">
                                                            {student.address}
                                                        </TableCell>
                                                    </>
                                                ) : (
                                                    <>
                                                        <TableCell className="py-3.5 px-5">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleToggle(student.id)}
                                                                className={cn(
                                                                    "rounded-full px-2.5 py-0.5 text-xs font-medium border",
                                                                    student.status === "Active"
                                                                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                                                                        : "bg-rose-500/10 text-rose-300 border-rose-500/25"
                                                                )}
                                                            >
                                                                {student.status}
                                                            </button>
                                                        </TableCell>
                                                        <TableCell className="py-3.5 px-5 text-slate-300">
                                                            {student.parents}
                                                        </TableCell>
                                                        <TableCell className="py-3.5 px-5 text-slate-300">
                                                            {student.phoneNumber}
                                                        </TableCell>
                                                    </>
                                                )}

                                                <TableCell className="py-3.5 px-5 text-right">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(student.id)}
                                                        aria-label={`Delete ${student.fullName}`}
                                                        className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    )}

                    {/* Cards View (always on mobile < md, or when viewMode === "cards") */}
                    <div
                        className={cn(
                            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                            viewMode === "table" ? "md:hidden" : "grid"
                        )}
                    >
                        {visibleStudents.map((student) => (
                            <div
                                key={student.id}
                                className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <h3 className="font-semibold text-white">
                                                {student.fullName}
                                            </h3>
                                            <p className="text-xs text-slate-400">
                                                {student.username} •{" "}
                                                <span className="text-indigo-300 font-medium">
                                                    {student.grade}
                                                </span>
                                            </p>
                                        </div>

                                        {mode !== "parents" && (
                                            <button
                                                type="button"
                                                onClick={() => handleToggle(student.id)}
                                                className={cn(
                                                    "rounded-full px-2.5 py-0.5 text-xs font-medium border shrink-0",
                                                    student.status === "Active"
                                                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                                                        : "bg-rose-500/10 text-rose-300 border-rose-500/25"
                                                )}
                                            >
                                                {student.status}
                                            </button>
                                        )}
                                    </div>

                                    <div className="space-y-1.5 text-xs text-slate-300">
                                        <p className="flex items-center gap-2">
                                            <Users className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                            <span>Parent: {student.parents}</span>
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                            <span>{student.phoneNumber}</span>
                                        </p>
                                        {mode === "parents" && student.address && (
                                            <p className="flex items-center gap-2 text-slate-400">
                                                <MapPin className="h-3.5 w-3.5 shrink-0" />
                                                <span>{student.address}</span>
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-end border-t border-slate-800/80 pt-3">
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(student.id)}
                                        aria-label={`Delete ${student.fullName}`}
                                        className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        <span>Remove</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}