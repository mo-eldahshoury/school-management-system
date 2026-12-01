"use client";

import * as React from "react";
import Link from "next/link";
import {
    Plus,
    Search,
    Trash2,
    BookOpen,
    Clock,
    Layers,
    Users,
    Eye,
    X,
} from "lucide-react";
import {
    cycleCourseStatus,
    deleteCourse,
    getCourses,
} from "@/modules/courses/api/coursesStore";
import type { CourseItem, CourseLevel, CourseStatus } from "@/modules/courses/types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<CourseStatus, string> = {
    Active:
        "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20",
    Draft:
        "bg-amber-500/10 text-amber-300 border-amber-500/25 hover:bg-amber-500/20",
    Archived:
        "bg-slate-500/15 text-slate-300 border-slate-600/40 hover:bg-slate-600/25",
};

const LEVEL_STYLE: Record<CourseLevel, string> = {
    Beginner: "text-sky-300 bg-sky-500/10 border-sky-500/20",
    Intermediate: "text-indigo-300 bg-indigo-500/10 border-indigo-500/20",
    Advanced: "text-purple-300 bg-purple-500/10 border-purple-500/20",
};

export default function ViewLessonPage() {
    const [courses, setCourses] = React.useState<CourseItem[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState<"All" | CourseStatus>("All");
    const [selectedCourse, setSelectedCourse] = React.useState<CourseItem | null>(null);

    React.useEffect(() => {
        getCourses()
            .then(setCourses)
            .finally(() => setLoading(false));
    }, []);

    const filteredCourses = React.useMemo(() => {
        return courses.filter((course) => {
            const matchesStatus =
                statusFilter === "All" || course.status === statusFilter;
            const q = search.trim().toLowerCase();
            const matchesSearch =
                !q ||
                course.title.toLowerCase().includes(q) ||
                course.code.toLowerCase().includes(q) ||
                course.category.toLowerCase().includes(q) ||
                course.instructor.toLowerCase().includes(q);
            return matchesStatus && matchesSearch;
        });
    }, [courses, search, statusFilter]);

    async function handleCycleStatus(id: string) {
        const updated = await cycleCourseStatus(id);
        if (!updated) return;
        setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
        if (selectedCourse?.id === id) setSelectedCourse(updated);
    }

    async function handleDelete(id: string) {
        const ok = await deleteCourse(id);
        if (!ok) return;
        setCourses((prev) => prev.filter((c) => c.id !== id));
        if (selectedCourse?.id === id) setSelectedCourse(null);
    }

    return (
        <div className="p-6 space-y-6 text-slate-100">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                        View Lessons & Courses
                    </h1>
                    <p className="text-sm text-slate-400">
                        Browse available lessons, inspect details, and manage publication status
                    </p>
                </div>

                <Link
                    href="/lessons/add"
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors w-fit"
                >
                    <Plus className="h-4 w-4" />
                    <span>Add Lesson</span>
                </Link>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-800/90 bg-[#0d1322] p-4">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search lesson title, code, track, or instructor..."
                        className="w-full rounded-lg border border-slate-800 bg-[#070b14] pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {(["All", "Active", "Draft", "Archived"] as const).map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setStatusFilter(item)}
                            className={cn(
                                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                                statusFilter === item
                                    ? "bg-indigo-600 text-white"
                                    : "bg-slate-800/90 text-slate-300 hover:bg-slate-700"
                            )}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            {/* Cards Grid */}
            {loading ? (
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-10 text-center text-sm text-slate-400">
                    Loading lessons...
                </div>
            ) : filteredCourses.length === 0 ? (
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-10 text-center space-y-3">
                    <p className="text-sm text-slate-400">No lessons match your filter.</p>
                    <Link
                        href="/lessons/add"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                    >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Create Lesson</span>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredCourses.map((course) => (
                        <div
                            key={course.id}
                            className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-5 flex flex-col justify-between space-y-4 hover:border-indigo-500/40 transition-colors"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="rounded bg-indigo-500/15 border border-indigo-500/25 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
                                        {course.code}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => handleCycleStatus(course.id)}
                                        title="Click to cycle status"
                                        className={cn(
                                            "rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors",
                                            STATUS_STYLE[course.status]
                                        )}
                                    >
                                        {course.status}
                                    </button>
                                </div>

                                <div>
                                    <h2 className="text-base font-bold text-white line-clamp-1">
                                        {course.title}
                                    </h2>
                                    <p className="text-xs text-slate-400 mt-0.5">
                                        {course.instructor} • {course.category}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                                    <span
                                        className={cn(
                                            "rounded-md border px-2 py-0.5 text-[11px] font-medium",
                                            LEVEL_STYLE[course.level]
                                        )}
                                    >
                                        {course.level}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-slate-400">
                                        <Layers className="h-3.5 w-3.5 text-indigo-400" />
                                        {course.lessonsCount} lessons
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-slate-400">
                                        <Clock className="h-3.5 w-3.5 text-indigo-400" />
                                        {course.durationHours}h
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                                    <Users className="h-3.5 w-3.5 text-emerald-400" />
                                    {course.enrolledCount} students
                                </span>

                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedCourse(course)}
                                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-indigo-600 hover:text-white transition-colors"
                                    >
                                        <Eye className="h-3.5 w-3.5" />
                                        <span>Details</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(course.id)}
                                        aria-label={`Delete ${course.title}`}
                                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Lesson Details Modal */}
            {selectedCourse && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0d1322] p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                            <div className="inline-flex items-center gap-2 text-indigo-300 font-semibold text-sm">
                                <BookOpen className="h-4 w-4" />
                                <span>{selectedCourse.code}</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedCourse(null)}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-lg font-bold text-white">{selectedCourse.title}</h3>
                            <p className="text-xs text-slate-400">
                                Instructor: <span className="text-slate-200">{selectedCourse.instructor}</span>
                            </p>
                            <p className="text-xs text-slate-400">
                                Category: <span className="text-slate-200">{selectedCourse.category}</span>
                            </p>
                            <p className="text-xs text-slate-400">
                                Level: <span className="text-slate-200">{selectedCourse.level}</span> • Status:{" "}
                                <span className="text-slate-200">{selectedCourse.status}</span>
                            </p>
                            <p className="text-xs text-slate-400">
                                Curriculum:{" "}
                                <span className="text-slate-200">
                                    {selectedCourse.lessonsCount} lessons ({selectedCourse.durationHours} hours)
                                </span>
                            </p>
                            <p className="text-xs text-slate-400">
                                Enrolled Students:{" "}
                                <span className="text-emerald-300 font-medium">
                                    {selectedCourse.enrolledCount}
                                </span>
                            </p>
                        </div>

                        <div className="flex justify-end pt-3 border-t border-slate-800/80">
                            <button
                                type="button"
                                onClick={() => setSelectedCourse(null)}
                                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}