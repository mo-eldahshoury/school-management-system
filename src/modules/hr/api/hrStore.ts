import type { CreateStaffInput, StaffFilters, StaffMember } from "../types";

const STORAGE_KEY = "erp_hr_staff_v1";

export const INITIAL_STAFF: StaffMember[] = [
    {
        id: "HR-101",
        fullName: "Hossam El-Din",
        username: "@hossam.hr",
        email: "hossam.hr@school.edu",
        department: "Human Resources",
        role: "HR Manager",
        status: "Active",
        salary: 22000,
        phoneNumber: "+20 100 554 1120",
        gender: "Male",
        hireDate: "September 01, 2021",
        address: "Cairo, Egypt",
    },
    {
        id: "HR-102",
        fullName: "Dina Samir",
        username: "@dina.acc",
        email: "dina.acc@school.edu",
        department: "Finance",
        role: "Senior Accountant",
        status: "Active",
        salary: 18500,
        phoneNumber: "+20 101 992 4310",
        gender: "Female",
        hireDate: "February 15, 2022",
        address: "Giza, Egypt",
    },
    {
        id: "HR-103",
        fullName: "Tamer Nabil",
        username: "@tamer.ops",
        email: "tamer.ops@school.edu",
        department: "Operations",
        role: "Campus Coordinator",
        status: "On Leave",
        salary: 14000,
        phoneNumber: "+20 112 710 8845",
        gender: "Male",
        hireDate: "October 10, 2023",
        address: "Alexandria, Egypt",
    },
    {
        id: "HR-104",
        fullName: "Rania Ashraf",
        username: "@rania.adm",
        email: "rania.adm@school.edu",
        department: "Administration",
        role: "Admissions Specialist",
        status: "Active",
        salary: 15500,
        phoneNumber: "+20 109 348 9021",
        gender: "Female",
        hireDate: "January 20, 2024",
        address: "Mansoura, Egypt",
    },
    {
        id: "HR-105",
        fullName: "Mahmoud Shawky",
        username: "@mahmoud.it",
        email: "mahmoud.it@school.edu",
        department: "IT Support",
        role: "Systems Administrator",
        status: "Inactive",
        salary: 17000,
        phoneNumber: "+20 106 812 6634",
        gender: "Male",
        hireDate: "March 05, 2022",
        address: "Zagazig, Egypt",
    },
];

export function readStaffStore(): StaffMember[] {
    if (typeof window === "undefined") return INITIAL_STAFF;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STAFF));
            return INITIAL_STAFF;
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : INITIAL_STAFF;
    } catch {
        return INITIAL_STAFF;
    }
}

export function writeStaffStore(staff: StaffMember[]): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(staff));
}

export async function getStaff(filters?: StaffFilters): Promise<StaffMember[]> {
    const all = readStaffStore();
    return all.filter((member) => {
        if (filters?.status && filters.status !== "All" && member.status !== filters.status) {
            return false;
        }
        if (
            filters?.department &&
            filters.department !== "All" &&
            member.department !== filters.department
        ) {
            return false;
        }
        if (filters?.search?.trim()) {
            const q = filters.search.trim().toLowerCase();
            const matches =
                member.fullName.toLowerCase().includes(q) ||
                member.username.toLowerCase().includes(q) ||
                member.department.toLowerCase().includes(q) ||
                member.role.toLowerCase().includes(q) ||
                member.email.toLowerCase().includes(q) ||
                member.address.toLowerCase().includes(q);
            if (!matches) return false;
        }
        return true;
    });
}

export async function addStaffMember(input: CreateStaffInput): Promise<StaffMember> {
    const cleanName = input.fullName.trim();
    const slug = cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ".")
        .replace(/^\.|\.$/g, "");

    const newMember: StaffMember = {
        id: `HR-${Date.now().toString().slice(-4)}`,
        fullName: cleanName,
        username: input.username?.trim() || `@${slug || "staff"}`,
        email: input.email.trim() || `${slug || "staff"}@school.edu`,
        department: input.department.trim() || "Administration",
        role: input.role.trim() || "Staff Member",
        status: input.status,
        salary: Number(input.salary) || 12000,
        phoneNumber: input.phoneNumber.trim() || "+20 100 000 0000",
        gender: input.gender,
        hireDate: input.hireDate.trim() || "November 30, 2026",
        address: input.address.trim() || "Cairo, Egypt",
    };

    const current = readStaffStore();
    writeStaffStore([newMember, ...current]);
    return newMember;
}

export async function cycleStaffStatus(id: string): Promise<StaffMember | null> {
    const order: Record<StaffMember["status"], StaffMember["status"]> = {
        Active: "On Leave",
        "On Leave": "Inactive",
        Inactive: "Active",
    };

    const current = readStaffStore();
    let updated: StaffMember | null = null;
    const next = current.map((m) => {
        if (m.id !== id) return m;
        updated = { ...m, status: order[m.status] };
        return updated;
    });

    if (!updated) return null;
    writeStaffStore(next);
    return updated;
}

export async function deleteStaffMember(id: string): Promise<boolean> {
    const current = readStaffStore();
    const next = current.filter((m) => m.id !== id);
    if (next.length === current.length) return false;
    writeStaffStore(next);
    return true;
}
