import type { CreateStudentInput, Student } from "../types";
import { readStudentsStore, writeStudentsStore } from "./getStudent";

export async function addStudent(input: CreateStudentInput): Promise<Student> {
    const cleanName = input.fullName.trim();
    const slug = cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ".")
        .replace(/^\.|\.$/g, "");

    const newStudent: Student = {
        id: `STD-${Date.now().toString().slice(-4)}`,
        fullName: cleanName,
        username: input.username?.trim() || `@${slug || "student"}`,
        email: input.email?.trim() || `${slug || "student"}@school.edu`,
        grade: input.grade.trim() || "Grade 10 - A",
        status: input.status,
        phoneNumber: input.phoneNumber.trim() || "+20 100 000 0000",
        parents: input.parents.trim() || "Guardian Name",
        gender: input.gender,
        birthday: input.birthday.trim() || "January 01, 2010",
        address: input.address.trim() || "Cairo, Egypt",
        avatarUrl: input.avatarUrl,
    };

    const current = readStudentsStore();
    writeStudentsStore([newStudent, ...current]);

    return newStudent;
}