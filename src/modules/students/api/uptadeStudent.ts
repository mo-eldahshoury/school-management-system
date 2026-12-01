import type { Student, UpdateStudentInput } from "../types";
import { readStudentsStore, writeStudentsStore } from "./getStudent";

export async function updateStudent(
    payload: UpdateStudentInput
): Promise<Student | null> {
    const current = readStudentsStore();
    let updatedItem: Student | null = null;

    const next = current.map((student) => {
        if (student.id !== payload.id) return student;
        updatedItem = {
            ...student,
            ...payload,
        };
        return updatedItem;
    });

    if (!updatedItem) return null;

    writeStudentsStore(next);
    return updatedItem;
}

export async function toggleStudentStatus(id: string): Promise<Student | null> {
    const current = readStudentsStore();
    const target = current.find((s) => s.id === id);
    if (!target) return null;

    return updateStudent({
        id,
        status: target.status === "Active" ? "Inactive" : "Active",
    });
}

export async function deleteStudent(id: string): Promise<boolean> {
    const current = readStudentsStore();
    const next = current.filter((s) => s.id !== id);
    if (next.length === current.length) return false;

    writeStudentsStore(next);
    return true;
}