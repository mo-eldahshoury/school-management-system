"use client";

import * as React from "react";
import {
    BookOpen,
    Plus,
    Search,
    Trash2,
    Pencil,
    X,
    Users,
    Clock,
    Layers,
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
import {
    addCourse,
    cycleCourseStatus,
    deleteCourse,
    getCourses,
    updateCourse,
} from "@/modules/courses/api/coursesStore";
import type {
    CourseItem,
    CourseLevel,
    CourseStatus,
} from "@/modules/courses/types";
import { cn } from "@/lib/utils";

type ViewMode = "table" | "cards";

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

const DEFAULT_FORM = {
    code: "",
    title: "",
    category: "Web Engineering",
    instructor: "",
    level: "Beginner" as CourseLevel,
    status: "Active" as CourseStatus,
    lessonsCount: "20",
    enrolledCount: "25",
    durationHours: "16",
};

export default function CoursesPage() {
    const [courses, setCourses] = React.useState<CourseItem[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState<"All" | CourseStatus>("All");
    const [viewMode, setViewMode] = React.useState<ViewMode>("table");

    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [editingId, setEditingId] = React.useState<string | null>(null);

    const [code, setCode] = React.useState(DEFAULT_FORM.code);
    const [title, setTitle] = React.useState(DEFAULT_FORM.title);
    const [category, setCategory] = React.useState(DEFAULT_FORM.category);
    const [instructor, setInstructor] = React.useState(DEFAULT_FORM.instructor);
    const [level, setLevel] = React.useState<CourseLevel>(DEFAULT_FORM.level);
    const [status, setStatus] = React.useState<CourseStatus>(DEFAULT_FORM.status);
    const [lessonsCount, setLessonsCount] = React.useState(DEFAULT_FORM.lessonsCount);
    const [enrolledCount, setEnrolledCount] = React.useState(DEFAULT_FORM.enrolledCount);
    const [durationHours, setDurationHours] = React.useState(DEFAULT_FORM.durationHours);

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

    const totalEnrolled = React.useMemo(
        () => courses.reduce((sum, c) => sum + (Number(c.enrolledCount) || 0), 0),
        [courses]
    );

    const totalHours = React.useMemo(
        () => courses.reduce((sum, c) => sum + (Number(c.durationHours) || 0), 0),
        [courses]
    );

    function resetForm() {
        setEditingId(null);
        setCode(DEFAULT_FORM.code);
        setTitle(DEFAULT_FORM.title);
        setCategory(DEFAULT_FORM.category);
        setInstructor(DEFAULT_FORM.instructor);
        setLevel(DEFAULT_FORM.level);
        setStatus(DEFAULT_FORM.status);
        setLessonsCount(DEFAULT_FORM.lessonsCount);
        setEnrolledCount(DEFAULT_FORM.enrolledCount);
        setDurationHours(DEFAULT_FORM.durationHours);
    }

    function openAddModal() {
        resetForm();
        setIsModalOpen(true);
    }

    function openEditModal(course: CourseItem) {
        setEditingId(course.id);
        setCode(course.code);
        setTitle(course.title);
        setCategory(course.category);
        setInstructor(course.instructor);
        setLevel(course.level);
        setStatus(course.status);
        setLessonsCount(String(course.lessonsCount));
        setEnrolledCount(String(course.enrolledCount));
        setDurationHours(String(course.durationHours));
        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
        resetForm();
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!title.trim()) return;

        const payload = {
            code: code.trim() || undefined,
            title: title.trim(),
            category: category.trim() || "General",
            instructor: instructor.trim() || "Unassigned",
            level,
            status,
            lessonsCount: Number(lessonsCount) || 10,
            enrolledCount: Number(enrolledCount) || 0,
            durationHours: Number(durationHours) || 12,
        };

        if (editingId) {
            const updated = await updateCourse(editingId, {
                ...payload,
                code: payload.code || code.trim() || "CRS-000",
            });
            if (updated) {
                setCourses((prev) => prev.map((c) => (c.id === editingId ? updated : c)));
            }
        } else {
            const created = await addCourse(payload);
            setCourses((prev) => [created, ...prev]);
        }

        closeModal();
    }

    async function handleCycleStatus(id: string) {
        const updated = await cycleCourseStatus(id);
        if (!updated) return;
        setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
    }

    async function handleDelete(id: string) {
        const ok = await deleteCourse(id);
        if (!ok) return;
        setCourses((prev) => prev.filter((c) => c.id !== id));
    }

    return (
        <div className="p-4 sm:p-6 space-y-6 text-slate-100">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                        Courses Management
                    </h1>
                    <p className="text-sm text-slate-400">
                        Manage courses, instructors, curriculum hours, and student enrollments
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    {/* View Mode Switcher (Table / Cards) */}
                    <div
                        className="inline-flex items-center rounded-lg border border-slate-800 bg-[#0d1322] p-1"
                        role="group"
                        aria-label="Switch courses view"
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

                    <button
                        type="button"
                        onClick={openAddModal}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors w-fit"
                    >
                        <Plus className="h-4 w-4" />
                        <span>Add Course</span>
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Total Courses</p>
                        <p className="text-2xl font-bold text-white mt-1">{courses.length}</p>
                    </div>
                    <div className="rounded-lg bg-indigo-500/15 p-2.5 text-indigo-300 border border-indigo-500/25">
                        <BookOpen className="h-5 w-5" />
                    </div>
                </div>

                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Enrolled Students</p>
                        <p className="text-2xl font-bold text-emerald-300 mt-1">{totalEnrolled}</p>
                    </div>
                    <div className="rounded-lg bg-emerald-500/15 p-2.5 text-emerald-300 border border-emerald-500/25">
                        <Users className="h-5 w-5" />
                    </div>
                </div>

                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Total Curriculum Hours</p>
                        <p className="text-2xl font-bold text-indigo-300 mt-1">{totalHours}h</p>
                    </div>
                    <div className="rounded-lg bg-indigo-500/15 p-2.5 text-indigo-300 border border-indigo-500/25">
                        <Clock className="h-5 w-5" />
                    </div>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-800/90 bg-[#0d1322] p-4">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by course title, code, category, or instructor..."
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

            {/* Loading / Empty / Data View */}
            {loading ? (
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] py-10 text-center text-sm text-slate-400">
                    Loading courses...
                </div>
            ) : filteredCourses.length === 0 ? (
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] py-10 text-center text-sm text-slate-400">
                    No courses match your search or filter.
                </div>
            ) : (
                <>
                    {/* Desktop Table View (when viewMode === "table") */}
                    {viewMode === "table" && (
                        <div className="hidden md:block rounded-xl border border-slate-800/90 bg-[#0d1322] overflow-hidden">
                            <div className="overflow-x-auto max-h-[calc(100vh-340px)]">
                                <Table className="min-w-full table-auto">
                                    <TableHeader className="bg-[#11192d] sticky top-0 z-10">
                                        <TableRow className="border-b border-slate-800/80 hover:bg-transparent">
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Course
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Instructor & Track
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Level
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Content
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Students
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Status
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-right text-xs font-semibold uppercase text-slate-400">
                                                Actions
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>

                                    <TableBody className="divide-y divide-slate-800/60 text-sm">
                                        {filteredCourses.map((course) => (
                                            <TableRow
                                                key={course.id}
                                                className="border-slate-800/60 hover:bg-slate-800/35 transition-colors"
                                            >
                                                <TableCell className="py-3.5 px-5">
                                                    <div>
                                                        <span className="inline-block rounded bg-indigo-500/15 border border-indigo-500/25 px-2 py-0.5 text-[11px] font-semibold text-indigo-300 mb-1">
                                                            {course.code}
                                                        </span>
                                                        <p className="font-medium text-white">{course.title}</p>
                                                    </div>
                                                </TableCell>

                                                <TableCell className="py-3.5 px-5">
                                                    <div className="space-y-0.5">
                                                        <p className="text-xs font-medium text-slate-200">
                                                            {course.instructor}
                                                        </p>
                                                        <p className="text-xs text-slate-400">{course.category}</p>
                                                    </div>
                                                </TableCell>

                                                <TableCell className="py-3.5 px-5">
                                                    <span
                                                        className={cn(
                                                            "rounded-md border px-2.5 py-0.5 text-xs font-medium",
                                                            LEVEL_STYLE[course.level]
                                                        )}
                                                    >
                                                        {course.level}
                                                    </span>
                                                </TableCell>

                                                <TableCell className="py-3.5 px-5 text-xs text-slate-300 whitespace-nowrap">
                                                    <div className="space-y-0.5">
                                                        <p className="inline-flex items-center gap-1">
                                                            <Layers className="h-3.5 w-3.5 text-indigo-400" />
                                                            {course.lessonsCount} lessons
                                                        </p>
                                                        <p className="text-slate-400">{course.durationHours} hours</p>
                                                    </div>
                                                </TableCell>

                                                <TableCell className="py-3.5 px-5 text-slate-200 whitespace-nowrap">
                                                    {course.enrolledCount}
                                                </TableCell>

                                                <TableCell className="py-3.5 px-5">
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
                                                </TableCell>

                                                <TableCell className="py-3.5 px-5 text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => openEditModal(course)}
                                                            aria-label={`Edit ${course.title}`}
                                                            className="rounded-md p-2 text-slate-400 hover:bg-indigo-500/15 hover:text-indigo-300 transition-colors"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(course.id)}
                                                            aria-label={`Delete ${course.title}`}
                                                            className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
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
                        {filteredCourses.map((course) => (
                            <div
                                key={course.id}
                                className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <span className="inline-block rounded bg-indigo-500/15 border border-indigo-500/25 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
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
                                        <h3 className="font-semibold text-white text-base">
                                            {course.title}
                                        </h3>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                            {course.instructor} • {course.category}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 text-xs">
                                        <span
                                            className={cn(
                                                "rounded-md border px-2 py-0.5 font-medium",
                                                LEVEL_STYLE[course.level]
                                            )}
                                        >
                                            {course.level}
                                        </span>
                                        <span className="rounded-md bg-slate-900 border border-slate-800 px-2 py-0.5 text-slate-300 inline-flex items-center gap-1">
                                            <Layers className="h-3 w-3 text-indigo-400" />
                                            {course.lessonsCount} lessons
                                        </span>
                                        <span className="rounded-md bg-slate-900 border border-slate-800 px-2 py-0.5 text-slate-300">
                                            {course.durationHours}h
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
                                    <span className="text-slate-300 inline-flex items-center gap-1.5">
                                        <Users className="h-3.5 w-3.5 text-emerald-400" />
                                        <strong className="text-white">{course.enrolledCount}</strong> enrolled
                                    </span>

                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(course)}
                                            aria-label={`Edit ${course.title}`}
                                            className="rounded-md p-2 text-slate-400 hover:bg-indigo-500/15 hover:text-indigo-300 transition-colors"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(course.id)}
                                            aria-label={`Delete ${course.title}`}
                                            className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Add / Edit Course Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-[#0d1322] p-6 sm:p-7 shadow-2xl space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                            <div>
                                <h2 className="text-lg font-bold text-white">
                                    {editingId ? "Edit Course" : "Add New Course"}
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Set course details, instructor, level, and schedule
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Course Title *
                                    </label>
                                    <input
                                        required
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="e.g. Full-Stack Next.js"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Course Code
                                    </label>
                                    <input
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        placeholder="e.g. WEB-301"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Category / Track
                                    </label>
                                    <input
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        placeholder="Web Engineering"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Instructor *
                                    </label>
                                    <input
                                        required
                                        value={instructor}
                                        onChange={(e) => setInstructor(e.target.value)}
                                        placeholder="e.g. Mohamed El-Dahshoury"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Level
                                    </label>
                                    <select
                                        value={level}
                                        onChange={(e) => setLevel(e.target.value as CourseLevel)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Status
                                    </label>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value as CourseStatus)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Draft">Draft</option>
                                        <option value="Archived">Archived</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Lessons Count
                                    </label>
                                    <input
                                        type="number"
                                        value={lessonsCount}
                                        onChange={(e) => setLessonsCount(e.target.value)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Duration (Hours)
                                    </label>
                                    <input
                                        type="number"
                                        value={durationHours}
                                        onChange={(e) => setDurationHours(e.target.value)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Enrolled Students
                                    </label>
                                    <input
                                        type="number"
                                        value={enrolledCount}
                                        onChange={(e) => setEnrolledCount(e.target.value)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-4">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                                >
                                    {editingId ? "Update Course" : "Save Course"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}