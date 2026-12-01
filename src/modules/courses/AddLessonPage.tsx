"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    PlusCircle,
    BookOpen,
    Clock,
    Layers,
    Users,
    CheckCircle2,
    Sparkles,
} from "lucide-react";
import { addCourse } from "@/modules/courses/api/coursesStore";
import type { CourseLevel, CourseStatus } from "@/modules/courses/types";

export default function AddLessonPage() {
    const router = useRouter();

    const [code, setCode] = React.useState("");
    const [title, setTitle] = React.useState("");
    const [category, setCategory] = React.useState("Web Engineering");
    const [instructor, setInstructor] = React.useState("");
    const [level, setLevel] = React.useState<CourseLevel>("Beginner");
    const [status, setStatus] = React.useState<CourseStatus>("Active");
    const [lessonsCount, setLessonsCount] = React.useState("12");
    const [enrolledCount, setEnrolledCount] = React.useState("0");
    const [durationHours, setDurationHours] = React.useState("8");
    const [submitting, setSubmitting] = React.useState(false);
    const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!title.trim() || submitting) return;

        setSubmitting(true);
        setSavedNotice(null);

        try {
            const created = await addCourse({
                code: code.trim() || undefined,
                title: title.trim(),
                category: category.trim() || "General",
                instructor: instructor.trim() || "Unassigned",
                level,
                status,
                lessonsCount: Number(lessonsCount) || 1,
                enrolledCount: Number(enrolledCount) || 0,
                durationHours: Number(durationHours) || 1,
            });

            setSavedNotice(`Added "${created.title}" (${created.code})`);
            setCode("");
            setTitle("");
            setInstructor("");
            setLessonsCount("12");
            setEnrolledCount("0");
            setDurationHours("8");
        } finally {
            setSubmitting(false);
        }
    }

    async function handleSaveAndView(e: React.FormEvent) {
        e.preventDefault();
        if (!title.trim() || submitting) return;

        setSubmitting(true);
        try {
            await addCourse({
                code: code.trim() || undefined,
                title: title.trim(),
                category: category.trim() || "General",
                instructor: instructor.trim() || "Unassigned",
                level,
                status,
                lessonsCount: Number(lessonsCount) || 1,
                enrolledCount: Number(enrolledCount) || 0,
                durationHours: Number(durationHours) || 1,
            });
            router.push("/lessons/view");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="min-h-[calc(100vh-80px)] w-full p-6 lg:p-8 text-slate-100">
            <div className="mx-auto max-w-7xl space-y-6">
                {/* Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800/80 pb-5">
                    <div className="space-y-1">
                        <Link
                            href="/lessons/view"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-indigo-200 mb-1"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Back to View Lessons</span>
                        </Link>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                            Add Lesson / Course
                        </h1>
                        <p className="text-sm text-slate-400">
                            Create a new lesson module with instructor, level, duration, and status
                        </p>
                    </div>
                </div>

                {savedNotice && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-200">
                        <div className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                            <span>{savedNotice}</span>
                        </div>
                        <Link
                            href="/lessons/view"
                            className="text-xs font-semibold underline hover:text-white shrink-0"
                        >
                            View in list
                        </Link>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
                    {/* Form (7 cols) */}
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-7 rounded-2xl border border-slate-800/90 bg-[#0d1322] p-6 sm:p-7 space-y-6 shadow-xl"
                    >
                        <div className="border-b border-slate-800/80 pb-3">
                            <h2 className="text-base font-semibold text-white">Lesson Details</h2>
                            <p className="text-xs text-slate-400 mt-0.5">
                                Fill in the required fields to publish or save as draft
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Lesson / Course Title *
                                </label>
                                <input
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Next.js App Router"
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Code (Optional)
                                </label>
                                <input
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    placeholder="LSN-104"
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Category / Track
                                </label>
                                <input
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    placeholder="Web Engineering"
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Instructor *
                                </label>
                                <input
                                    required
                                    value={instructor}
                                    onChange={(e) => setInstructor(e.target.value)}
                                    placeholder="Mohamed El-Dahshoury"
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Level
                                </label>
                                <select
                                    value={level}
                                    onChange={(e) => setLevel(e.target.value as CourseLevel)}
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                >
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Status
                                </label>
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as CourseStatus)}
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                >
                                    <option value="Active">Active</option>
                                    <option value="Draft">Draft</option>
                                    <option value="Archived">Archived</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Lessons Count
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    value={lessonsCount}
                                    onChange={(e) => setLessonsCount(e.target.value)}
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Duration (Hours)
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    value={durationHours}
                                    onChange={(e) => setDurationHours(e.target.value)}
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Enrolled Students
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={enrolledCount}
                                    onChange={(e) => setEnrolledCount(e.target.value)}
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-800/80 pt-5">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-700 px-5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors disabled:opacity-50"
                            >
                                <PlusCircle className="h-4 w-4 text-indigo-400" />
                                <span>Save & Add Another</span>
                            </button>

                            <button
                                type="button"
                                disabled={submitting}
                                onClick={handleSaveAndView}
                                className="h-11 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors disabled:opacity-50"
                            >
                                Save & View Lessons
                            </button>
                        </div>
                    </form>

                    {/* Live Preview Card (5 cols) */}
                    <div className="lg:col-span-5 rounded-2xl border border-slate-800/90 bg-[#0d1322] p-6 sm:p-7 space-y-6 shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                                <Sparkles className="h-4 w-4" />
                                <span>Live Card Preview</span>
                            </div>
                            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-xs font-medium text-emerald-300">
                                {status}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <span className="inline-block rounded-lg bg-indigo-500/15 border border-indigo-500/25 px-3 py-1 text-xs font-semibold text-indigo-300">
                                {code.trim() ? code.trim().toUpperCase() : "AUTO-CODE"}
                            </span>
                            <h3 className="text-xl font-bold text-white leading-snug">
                                {title.trim() || "Untitled Lesson"}
                            </h3>
                            <p className="text-sm text-slate-400">
                                {instructor.trim() || "Instructor Name"} •{" "}
                                <span className="text-slate-300">{category.trim() || "Category"}</span>
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-2">
                            <div className="rounded-xl bg-[#070b14] p-3.5 border border-slate-800/90 space-y-1">
                                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                                    <Layers className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                                    <span>Lessons</span>
                                </p>
                                <p className="text-lg font-bold text-white">{lessonsCount || 0}</p>
                            </div>

                            <div className="rounded-xl bg-[#070b14] p-3.5 border border-slate-800/90 space-y-1">
                                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                                    <Clock className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                                    <span>Hours</span>
                                </p>
                                <p className="text-lg font-bold text-white">{durationHours || 0}h</p>
                            </div>

                            <div className="rounded-xl bg-[#070b14] p-3.5 border border-slate-800/90 space-y-1">
                                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                                    <Users className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                                    <span>Students</span>
                                </p>
                                <p className="text-lg font-bold text-white">{enrolledCount || 0}</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-[#070b14]/80 border border-slate-800/70 px-4 py-3 text-xs">
                            <span className="inline-flex items-center gap-2 text-slate-400">
                                <BookOpen className="h-4 w-4 text-indigo-400" />
                                <span>Difficulty Level</span>
                            </span>
                            <span className="font-semibold text-indigo-200">{level}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}