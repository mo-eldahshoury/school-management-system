export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type CourseStatus = "Active" | "Draft" | "Archived";

export interface CourseItem {
    id: string;
    code: string;
    title: string;
    category: string;
    instructor: string;
    level: CourseLevel;
    status: CourseStatus;
    lessonsCount: number;
    enrolledCount: number;
    durationHours: number;
}

export type CreateCourseInput = Omit<CourseItem, "id" | "code"> & {
    code?: string;
};