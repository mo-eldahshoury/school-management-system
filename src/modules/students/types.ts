export type StudentStatus = "Active" | "Inactive";
export type StudentGender = "Male" | "Female";

export interface Student {
  id: string;
  fullName: string;
  username: string;
  email?: string;
  grade: string;
  status: StudentStatus;
  phoneNumber: string;
  parents: string;
  gender: StudentGender;
  birthday: string;
  address: string;
  avatarUrl?: string;
}

export type CreateStudentInput = Omit<Student, "id" | "username"> & {
  username?: string;
};

export type UpdateStudentInput = Partial<Omit<Student, "id">> & {
  id: string;
};

export interface StudentFilters {
  search?: string;
  status?: "All" | StudentStatus;
  grade?: string;
}