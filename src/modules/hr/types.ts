export type StaffStatus = "Active" | "On Leave" | "Inactive";
export type StaffGender = "Male" | "Female";

export interface StaffMember {
    id: string;
    fullName: string;
    username: string;
    email: string;
    department: string;
    role: string;
    status: StaffStatus;
    salary: number;
    phoneNumber: string;
    gender: StaffGender;
    hireDate: string;
    address: string;
}

export type CreateStaffInput = Omit<StaffMember, "id" | "username"> & {
    username?: string;
};

export interface StaffFilters {
    search?: string;
    status?: "All" | StaffStatus;
    department?: string;
}