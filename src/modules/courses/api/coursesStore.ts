import type { CourseItem, CreateCourseInput } from "../types";

const STORAGE_KEY = "erp_courses_data_v1";

export const INITIAL_COURSES: CourseItem[] = [
    {
        id: "CRS-1",
        code: "CS-101",
        title: "Introduction to Programming & Logic",
        category: "Computer Science",
        instructor: "Eng. Karim Mansour",
        level: "Beginner",
        status: "Active",
        lessonsCount: 24,
        enrolledCount: 42,
        durationHours: 18,
    },
    {
        id: "CRS-2",
        code: "WEB-202",
        title: "Modern Web Development (React & Next.js)",
        category: "Web Engineering",
        instructor: "Mohamed El-Dahshoury",
        level: "Intermediate",
        status: "Active",
        lessonsCount: 36,
        enrolledCount: 58,
        durationHours: 32,
    },
    {
        id: "CRS-3",
        code: "ARB-110",
        title: "Arabic Phonetics & Articulation Traits",
        category: "Languages",
        instructor: "Ustadh Tariq Hassan",
        level: "Beginner",
        status: "Active",
        lessonsCount: 20,
        enrolledCount: 31,
        durationHours: 15,
    },
    {
        id: "CRS-4",
        code: "DB-305",
        title: "Relational Databases & System Design",
        category: "Backend & Data",
        instructor: "Nadia Samir",
        level: "Advanced",
        status: "Draft",
        lessonsCount: 28,
        enrolledCount: 14,
        durationHours: 25,
    },
];

export function readCoursesStore(): CourseItem[] {
    if (typeof window === "undefined") return INITIAL_COURSES;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COURSES));
            return INITIAL_COURSES;
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : INITIAL_COURSES;
    } catch {
        return INITIAL_COURSES;
    }
}

export function writeCoursesStore(courses: CourseItem[]): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

export async function getCourses(): Promise<CourseItem[]> {
    return readCoursesStore();
}

export async function addCourse(input: CreateCourseInput): Promise<CourseItem> {
    const cleanTitle = input.title.trim();
    const prefix =
        (input.category.trim().slice(0, 3) || "CRS").toUpperCase().replace(/[^A-Z]/g, "C") ||
        "CRS";

    const created: CourseItem = {
        id: `CRS-${Date.now().toString().slice(-4)}`,
        code: input.code?.trim().toUpperCase() || `${prefix}-${Math.floor(100 + Math.random() * 899)}`,
        title: cleanTitle,
        category: input.category.trim() || "General",
        instructor: input.instructor.trim() || "Unassigned",
        level: input.level,
        status: input.status,
        lessonsCount: Number(input.lessonsCount) || 10,
        enrolledCount: Number(input.enrolledCount) || 0,
        durationHours: Number(input.durationHours) || 12,
    };

    const current = readCoursesStore();
    writeCoursesStore([created, ...current]);
    return created;
}

export async function updateCourse(
    id: string,
    patch: Partial<Omit<CourseItem, "id">>
): Promise<CourseItem | null> {
    const current = readCoursesStore();
    let updated: CourseItem | null = null;
    const next = current.map((course) => {
        if (course.id !== id) return course;
        updated = { ...course, ...patch };
        return updated;
    });

    if (!updated) return null;
    writeCoursesStore(next);
    return updated;
}

export async function cycleCourseStatus(id: string): Promise<CourseItem | null> {
    const order: Record<CourseItem["status"], CourseItem["status"]> = {
        Active: "Draft",
        Draft: "Archived",
        Archived: "Active",
    };
    const current = readCoursesStore();
    const target = current.find((c) => c.id === id);
    if (!target) return null;
    return updateCourse(id, { status: order[target.status] });
}

export async function deleteCourse(id: string): Promise<boolean> {
    const current = readCoursesStore();
    const next = current.filter((c) => c.id !== id);
    if (next.length === current.length) return false;
    writeCoursesStore(next);
    return true;
}