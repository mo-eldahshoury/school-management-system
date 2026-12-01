import type { Student, StudentFilters } from "../types";

const STORAGE_KEY = "erp_students_module_v1";

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "STD-101",
    fullName: "Youssef Mahmoud",
    username: "@youssef.m",
    email: "youssef.m@school.edu",
    grade: "Grade 10 - A",
    status: "Active",
    phoneNumber: "+20 100 341 9920",
    parents: "Mahmoud El-Sayed",
    gender: "Male",
    birthday: "March 12, 2010",
    address: "Cairo, Egypt",
  },
  {
    id: "STD-102",
    fullName: "Mariam Tarek",
    username: "@mariam.t",
    email: "mariam.t@school.edu",
    grade: "Grade 11 - B",
    status: "Active",
    phoneNumber: "+20 101 782 4410",
    parents: "Tarek Abdallah",
    gender: "Female",
    birthday: "August 25, 2009",
    address: "Giza, Egypt",
  },
  {
    id: "STD-103",
    fullName: "Omar Khaled",
    username: "@omar.k",
    email: "omar.k@school.edu",
    grade: "Grade 9 - A",
    status: "Inactive",
    phoneNumber: "+20 112 905 3188",
    parents: "Khaled Mansour",
    gender: "Male",
    birthday: "November 08, 2011",
    address: "Alexandria, Egypt",
  },
  {
    id: "STD-104",
    fullName: "Nourhan Adel",
    username: "@nourhan.a",
    email: "nourhan.a@school.edu",
    grade: "Grade 12 - A",
    status: "Active",
    phoneNumber: "+20 109 514 7762",
    parents: "Adel Ibrahim",
    gender: "Female",
    birthday: "January 19, 2008",
    address: "Mansoura, Egypt",
  },
];

export function readStudentsStore(): Student[] {
  if (typeof window === "undefined") return INITIAL_STUDENTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      return INITIAL_STUDENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_STUDENTS;
  } catch {
    return INITIAL_STUDENTS;
  }
}

export function writeStudentsStore(students: Student[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

export async function getStudents(filters?: StudentFilters): Promise<Student[]> {
  const all = readStudentsStore();

  return all.filter((student) => {
    if (filters?.status && filters.status !== "All" && student.status !== filters.status) {
      return false;
    }
    if (filters?.grade && filters.grade !== "All" && student.grade !== filters.grade) {
      return false;
    }
    if (filters?.search?.trim()) {
      const q = filters.search.trim().toLowerCase();
      const matches =
        student.fullName.toLowerCase().includes(q) ||
        student.username.toLowerCase().includes(q) ||
        student.grade.toLowerCase().includes(q) ||
        student.parents.toLowerCase().includes(q) ||
        student.address.toLowerCase().includes(q);
      if (!matches) return false;
    }
    return true;
  });
}

export async function getStudentById(id: string): Promise<Student | undefined> {
  const all = readStudentsStore();
  return all.find((s) => s.id === id);
}