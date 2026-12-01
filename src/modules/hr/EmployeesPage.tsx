"use client";

import * as React from "react";
import {
    Search,
    UserPlus,
    Trash2,
    Pencil,
    X,
    Briefcase,
    Mail,
    Users,
    DollarSign,
    UserCheck,
    Phone,
    MapPin,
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
    addStaffMember,
    cycleStaffStatus,
    deleteStaffMember,
    getStaff,
    readStaffStore,
    writeStaffStore,
} from "@/modules/hr/api/hrStore";
import type {
    StaffGender,
    StaffMember,
    StaffStatus,
} from "@/modules/hr/types";
import { cn } from "@/lib/utils";

type ViewMode = "table" | "cards";

const STATUS_BADGE: Record<StaffStatus, string> = {
    Active:
        "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20",
    "On Leave":
        "bg-amber-500/10 text-amber-300 border-amber-500/25 hover:bg-amber-500/20",
    Inactive:
        "bg-rose-500/10 text-rose-300 border-rose-500/25 hover:bg-rose-500/20",
};

const DEFAULT_FORM = {
    fullName: "",
    email: "",
    department: "Human Resources",
    role: "",
    status: "Active" as StaffStatus,
    salary: "15000",
    phoneNumber: "",
    gender: "Male" as StaffGender,
    address: "",
};

function getInitials(name: string) {
    return name
        .split(" ")
        .slice(0, 2)
        .map((p) => p[0])
        .join("")
        .toUpperCase();
}

export default function EmployeesPage() {
    const [staff, setStaff] = React.useState<StaffMember[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState<"All" | StaffStatus>("All");
    const [viewMode, setViewMode] = React.useState<ViewMode>("table");

    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [editingId, setEditingId] = React.useState<string | null>(null);

    const [fullName, setFullName] = React.useState(DEFAULT_FORM.fullName);
    const [email, setEmail] = React.useState(DEFAULT_FORM.email);
    const [department, setDepartment] = React.useState(DEFAULT_FORM.department);
    const [role, setRole] = React.useState(DEFAULT_FORM.role);
    const [status, setStatus] = React.useState<StaffStatus>(DEFAULT_FORM.status);
    const [salary, setSalary] = React.useState(DEFAULT_FORM.salary);
    const [phoneNumber, setPhoneNumber] = React.useState(DEFAULT_FORM.phoneNumber);
    const [gender, setGender] = React.useState<StaffGender>(DEFAULT_FORM.gender);
    const [address, setAddress] = React.useState(DEFAULT_FORM.address);

    React.useEffect(() => {
        getStaff()
            .then(setStaff)
            .finally(() => setLoading(false));
    }, []);

    const filteredStaff = React.useMemo(() => {
        return staff.filter((member) => {
            const matchesStatus =
                statusFilter === "All" || member.status === statusFilter;
            const q = search.trim().toLowerCase();
            const matchesSearch =
                !q ||
                member.fullName.toLowerCase().includes(q) ||
                member.department.toLowerCase().includes(q) ||
                member.role.toLowerCase().includes(q) ||
                member.email.toLowerCase().includes(q) ||
                member.address.toLowerCase().includes(q);
            return matchesStatus && matchesSearch;
        });
    }, [staff, search, statusFilter]);

    const activeCount = React.useMemo(
        () => staff.filter((m) => m.status === "Active").length,
        [staff]
    );

    const totalPayroll = React.useMemo(
        () => staff.reduce((acc, m) => acc + (Number(m.salary) || 0), 0),
        [staff]
    );

    function resetForm() {
        setEditingId(null);
        setFullName(DEFAULT_FORM.fullName);
        setEmail(DEFAULT_FORM.email);
        setDepartment(DEFAULT_FORM.department);
        setRole(DEFAULT_FORM.role);
        setStatus(DEFAULT_FORM.status);
        setSalary(DEFAULT_FORM.salary);
        setPhoneNumber(DEFAULT_FORM.phoneNumber);
        setGender(DEFAULT_FORM.gender);
        setAddress(DEFAULT_FORM.address);
    }

    function openAddModal() {
        resetForm();
        setIsModalOpen(true);
    }

    function openEditModal(member: StaffMember) {
        setEditingId(member.id);
        setFullName(member.fullName);
        setEmail(member.email);
        setDepartment(member.department);
        setRole(member.role);
        setStatus(member.status);
        setSalary(String(member.salary));
        setPhoneNumber(member.phoneNumber);
        setGender(member.gender);
        setAddress(member.address);
        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
        resetForm();
    }

    async function handleCycleStatus(id: string) {
        const updated = await cycleStaffStatus(id);
        if (!updated) return;
        setStaff((prev) => prev.map((m) => (m.id === id ? updated : m)));
    }

    async function handleDelete(id: string) {
        const ok = await deleteStaffMember(id);
        if (!ok) return;
        setStaff((prev) => prev.filter((m) => m.id !== id));
    }

    async function handleSubmitStaff(e: React.FormEvent) {
        e.preventDefault();
        if (!fullName.trim()) return;

        if (editingId) {
            const current = readStaffStore();
            let updatedMember: StaffMember | null = null;
            const next = current.map((m) => {
                if (m.id !== editingId) return m;
                updatedMember = {
                    ...m,
                    fullName: fullName.trim(),
                    email: email.trim() || m.email,
                    department: department.trim() || "Administration",
                    role: role.trim() || "Staff Member",
                    status,
                    salary: Number(salary) || 12000,
                    phoneNumber: phoneNumber.trim() || "+20 100 000 0000",
                    gender,
                    address: address.trim() || "Cairo, Egypt",
                };
                return updatedMember;
            });

            if (updatedMember) {
                writeStaffStore(next);
                setStaff(next);
            }
        } else {
            const created = await addStaffMember({
                fullName: fullName.trim(),
                email: email.trim(),
                department: department.trim() || "Administration",
                role: role.trim() || "Staff Member",
                status,
                salary: Number(salary) || 12000,
                phoneNumber: phoneNumber.trim() || "+20 100 000 0000",
                gender,
                hireDate: new Date().toLocaleDateString("en-US", {
                    month: "long",
                    day: "2-digit",
                    year: "numeric",
                }),
                address: address.trim() || "Cairo, Egypt",
            });
            setStaff((prev) => [created, ...prev]);
        }

        closeModal();
    }

    return (
        <div className="p-4 sm:p-6 space-y-6 text-slate-100">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                        Employees Directory
                    </h1>
                    <p className="text-sm text-slate-400">
                        Manage employee profiles, statuses, contact info, and salaries
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    {/* View Mode Switcher (Table / Cards) */}
                    <div
                        className="inline-flex items-center rounded-lg border border-slate-800 bg-[#0d1322] p-1"
                        role="group"
                        aria-label="Switch employees view"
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
                        <UserPlus className="h-4 w-4" />
                        <span>Add Employee</span>
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Total Employees</p>
                        <p className="text-2xl font-bold text-white mt-1">{staff.length}</p>
                    </div>
                    <div className="rounded-lg bg-indigo-500/15 p-2.5 text-indigo-300 border border-indigo-500/25">
                        <Users className="h-5 w-5" />
                    </div>
                </div>

                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Active Staff</p>
                        <p className="text-2xl font-bold text-emerald-300 mt-1">{activeCount}</p>
                    </div>
                    <div className="rounded-lg bg-emerald-500/15 p-2.5 text-emerald-300 border border-emerald-500/25">
                        <UserCheck className="h-5 w-5" />
                    </div>
                </div>

                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Monthly Payroll</p>
                        <p className="text-2xl font-bold text-indigo-300 mt-1">
                            ${totalPayroll.toLocaleString()}
                        </p>
                    </div>
                    <div className="rounded-lg bg-indigo-500/15 p-2.5 text-indigo-300 border border-indigo-500/25">
                        <DollarSign className="h-5 w-5" />
                    </div>
                </div>
            </div>

            {/* Search & Status Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-800/90 bg-[#0d1322] p-4">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search employee by name, role, email, or city..."
                        className="w-full rounded-lg border border-slate-800 bg-[#070b14] pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {(["All", "Active", "On Leave", "Inactive"] as const).map((item) => (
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
                    Loading employees...
                </div>
            ) : filteredStaff.length === 0 ? (
                <div className="rounded-xl border border-slate-800/90 bg-[#0d1322] py-10 text-center text-sm text-slate-400">
                    No employees found.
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
                                                Employee
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Department & Role
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Status
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Salary
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-left text-xs font-semibold uppercase text-slate-400">
                                                Phone
                                            </TableHead>
                                            <TableHead className="py-3.5 px-5 text-right text-xs font-semibold uppercase text-slate-400">
                                                Actions
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>

                                    <TableBody className="divide-y divide-slate-800/60 text-sm">
                                        {filteredStaff.map((member) => {
                                            const initials = getInitials(member.fullName);

                                            return (
                                                <TableRow
                                                    key={member.id}
                                                    className="border-slate-800/60 hover:bg-slate-800/35 transition-colors"
                                                >
                                                    <TableCell className="py-3.5 px-5">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-xs font-semibold text-indigo-300 border border-indigo-500/25">
                                                                {initials}
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-white">{member.fullName}</p>
                                                                <p className="flex items-center gap-1 text-xs text-slate-400">
                                                                    <Mail className="h-3 w-3" />
                                                                    {member.email}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </TableCell>

                                                    <TableCell className="py-3.5 px-5">
                                                        <div className="space-y-0.5">
                                                            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
                                                                <Briefcase className="h-3.5 w-3.5" />
                                                                {member.role}
                                                            </p>
                                                            <p className="text-xs text-slate-400">{member.department}</p>
                                                        </div>
                                                    </TableCell>

                                                    <TableCell className="py-3.5 px-5">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleCycleStatus(member.id)}
                                                            title="Click to cycle status"
                                                            className={cn(
                                                                "rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors",
                                                                STATUS_BADGE[member.status]
                                                            )}
                                                        >
                                                            {member.status}
                                                        </button>
                                                    </TableCell>

                                                    <TableCell className="py-3.5 px-5 font-medium text-slate-200 whitespace-nowrap">
                                                        ${member.salary.toLocaleString()}
                                                    </TableCell>

                                                    <TableCell className="py-3.5 px-5 text-slate-300 whitespace-nowrap">
                                                        {member.phoneNumber}
                                                    </TableCell>

                                                    <TableCell className="py-3.5 px-5 text-right whitespace-nowrap">
                                                        <div className="inline-flex items-center gap-1">
                                                            <button
                                                                type="button"
                                                                onClick={() => openEditModal(member)}
                                                                aria-label={`Edit ${member.fullName}`}
                                                                className="rounded-md p-2 text-slate-400 hover:bg-indigo-500/15 hover:text-indigo-300 transition-colors"
                                                            >
                                                                <Pencil className="h-4 w-4" />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(member.id)}
                                                                aria-label={`Delete ${member.fullName}`}
                                                                className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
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
                        {filteredStaff.map((member) => {
                            const initials = getInitials(member.fullName);

                            return (
                                <div
                                    key={member.id}
                                    className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-4 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-xs font-semibold text-indigo-300 border border-indigo-500/25">
                                                    {initials}
                                                </div>
                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-white truncate">
                                                        {member.fullName}
                                                    </h3>
                                                    <p className="text-xs text-slate-400 truncate">
                                                        {member.role} • {member.department}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => handleCycleStatus(member.id)}
                                                title="Click to cycle status"
                                                className={cn(
                                                    "rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors shrink-0",
                                                    STATUS_BADGE[member.status]
                                                )}
                                            >
                                                {member.status}
                                            </button>
                                        </div>

                                        <div className="space-y-1.5 text-xs text-slate-300">
                                            <p className="flex items-center gap-2 text-slate-400 break-all">
                                                <Mail className="h-3.5 w-3.5 shrink-0" />
                                                <span>{member.email}</span>
                                            </p>
                                            <p className="flex items-center gap-2 text-slate-300">
                                                <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                                <span>{member.phoneNumber}</span>
                                            </p>
                                            <p className="flex items-center gap-2 text-slate-400">
                                                <MapPin className="h-3.5 w-3.5 shrink-0" />
                                                <span>{member.address}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
                                        <span className="font-semibold text-indigo-300">
                                            ${member.salary.toLocaleString()}
                                            <span className="text-slate-400 font-normal"> / mo</span>
                                        </span>

                                        <div className="flex items-center gap-1">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(member)}
                                                aria-label={`Edit ${member.fullName}`}
                                                className="rounded-md p-2 text-slate-400 hover:bg-indigo-500/15 hover:text-indigo-300 transition-colors"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(member.id)}
                                                aria-label={`Delete ${member.fullName}`}
                                                className="rounded-md p-2 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}

            {/* Add / Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-[#0d1322] p-6 sm:p-7 shadow-2xl space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                            <div>
                                <h2 className="text-lg font-bold text-white">
                                    {editingId ? "Edit Employee" : "Add Employee"}
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Manage employee record, role, and salary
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

                        <form onSubmit={handleSubmitStaff} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Full Name *
                                    </label>
                                    <input
                                        required
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="e.g. Karim Mansour"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="karim@school.edu"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Department
                                    </label>
                                    <input
                                        value={department}
                                        onChange={(e) => setDepartment(e.target.value)}
                                        placeholder="Human Resources"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Role / Job Title *
                                    </label>
                                    <input
                                        required
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        placeholder="e.g. HR Specialist"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Monthly Salary ($)
                                    </label>
                                    <input
                                        type="number"
                                        value={salary}
                                        onChange={(e) => setSalary(e.target.value)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Status
                                    </label>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value as StaffStatus)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="On Leave">On Leave</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        placeholder="+20 100 000 0000"
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Gender
                                    </label>
                                    <select
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value as StaffGender)}
                                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-medium text-slate-300 mb-1">
                                        Address
                                    </label>
                                    <input
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        placeholder="Cairo, Egypt"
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
                                    {editingId ? "Update Employee" : "Save Employee"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}