"use client";

import * as React from "react";
import { ShieldCheck, Users, Plus, X, Check } from "lucide-react";
import { getStaff } from "@/modules/hr/api/hrStore";
import type { StaffMember } from "@/modules/hr/types";

interface CustomRole {
    id: string;
    roleTitle: string;
    department: string;
    permissions: string[];
}

const DEFAULT_CUSTOM_ROLES: CustomRole[] = [
    {
        id: "ROLE-1",
        roleTitle: "HR Manager",
        department: "Human Resources",
        permissions: ["Manage Staff", "Approve Leaves", "View Payroll"],
    },
    {
        id: "ROLE-2",
        roleTitle: "Senior Accountant",
        department: "Finance",
        permissions: ["Manage Invoices", "View Payroll", "Financial Reports"],
    },
    {
        id: "ROLE-3",
        roleTitle: "Campus Coordinator",
        department: "Operations",
        permissions: ["Manage Schedules", "Facility Access", "Attendance Logs"],
    },
];

const AVAILABLE_PERMISSIONS = [
    "Manage Staff",
    "Approve Leaves",
    "View Payroll",
    "Manage Invoices",
    "Financial Reports",
    "Manage Schedules",
    "Facility Access",
    "Attendance Logs",
];

export default function RolesPage() {
    const [staff, setStaff] = React.useState<StaffMember[]>([]);
    const [customRoles, setCustomRoles] = React.useState<CustomRole[]>(DEFAULT_CUSTOM_ROLES);
    const [isAddOpen, setIsAddOpen] = React.useState(false);

    const [roleTitle, setRoleTitle] = React.useState("");
    const [department, setDepartment] = React.useState("Human Resources");
    const [selectedPermissions, setSelectedPermissions] = React.useState<string[]>([
        "Manage Staff",
    ]);

    React.useEffect(() => {
        getStaff().then(setStaff);
    }, []);

    const derivedRoles = React.useMemo(() => {
        const map = new Map<
            string,
            { roleTitle: string; department: string; count: number; totalSalary: number }
        >();

        for (const r of customRoles) {
            map.set(r.roleTitle.toLowerCase(), {
                roleTitle: r.roleTitle,
                department: r.department,
                count: 0,
                totalSalary: 0,
            });
        }

        for (const member of staff) {
            const key = member.role.toLowerCase();
            const existing = map.get(key);
            if (existing) {
                existing.count += 1;
                existing.totalSalary += Number(member.salary) || 0;
            } else {
                map.set(key, {
                    roleTitle: member.role,
                    department: member.department,
                    count: 1,
                    totalSalary: Number(member.salary) || 0,
                });
            }
        }

        return Array.from(map.values()).map((item) => {
            const matchedCustom = customRoles.find(
                (cr) => cr.roleTitle.toLowerCase() === item.roleTitle.toLowerCase()
            );
            return {
                ...item,
                avgSalary: item.count > 0 ? Math.round(item.totalSalary / item.count) : 0,
                permissions: matchedCustom?.permissions ?? ["View Records", "Team Access"],
            };
        });
    }, [staff, customRoles]);

    function togglePermission(perm: string) {
        setSelectedPermissions((prev) =>
            prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
        );
    }

    function handleCreateRole(e: React.FormEvent) {
        e.preventDefault();
        if (!roleTitle.trim()) return;

        const newRole: CustomRole = {
            id: `ROLE-${Date.now().toString().slice(-4)}`,
            roleTitle: roleTitle.trim(),
            department: department.trim() || "Administration",
            permissions:
                selectedPermissions.length > 0 ? selectedPermissions : ["View Records"],
        };

        setCustomRoles((prev) => [newRole, ...prev]);
        setRoleTitle("");
        setSelectedPermissions(["Manage Staff"]);
        setIsAddOpen(false);
    }

    return (
        <div className="p-6 space-y-6 text-slate-100">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                        Roles & Permissions
                    </h1>
                    <p className="text-sm text-slate-400">
                        {derivedRoles.length} roles across departments based on your staff records
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsAddOpen(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors w-fit"
                >
                    <Plus className="h-4 w-4" />
                    <span>Add Role</span>
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {derivedRoles.map((roleItem) => (
                    <div
                        key={`${roleItem.roleTitle}-${roleItem.department}`}
                        className="rounded-xl border border-slate-800/90 bg-[#0d1322] p-5 flex flex-col justify-between space-y-4 hover:border-indigo-500/40 transition-colors"
                    >
                        <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                                <div className="inline-flex items-center gap-2 text-indigo-300 font-semibold text-base">
                                    <ShieldCheck className="h-5 w-5 shrink-0" />
                                    <span>{roleItem.roleTitle}</span>
                                </div>
                                <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/90 px-2.5 py-0.5 text-xs text-slate-300">
                                    <Users className="h-3.5 w-3.5 text-indigo-400" />
                                    {roleItem.count}
                                </span>
                            </div>

                            <p className="text-xs text-slate-400">
                                Department: <span className="text-slate-200">{roleItem.department}</span>
                            </p>

                            <p className="text-xs text-slate-400">
                                Avg. Salary:{" "}
                                <span className="text-emerald-300 font-medium">
                                    ${roleItem.avgSalary.toLocaleString()}
                                </span>
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/70">
                            {roleItem.permissions.map((perm) => (
                                <span
                                    key={perm}
                                    className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-[11px] font-medium text-indigo-200"
                                >
                                    {perm}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {isAddOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0d1322] p-6 shadow-2xl space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                            <h2 className="text-lg font-bold text-white">Create New Role</h2>
                            <button
                                type="button"
                                onClick={() => setIsAddOpen(false)}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateRole} className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-300 mb-1">
                                    Role Title *
                                </label>
                                <input
                                    required
                                    value={roleTitle}
                                    onChange={(e) => setRoleTitle(e.target.value)}
                                    placeholder="e.g. Payroll Specialist"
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
                                <label className="block text-xs font-medium text-slate-300 mb-2">
                                    Permissions
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    {AVAILABLE_PERMISSIONS.map((perm) => {
                                        const active = selectedPermissions.includes(perm);
                                        return (
                                            <button
                                                key={perm}
                                                type="button"
                                                onClick={() => togglePermission(perm)}
                                                className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${active
                                                        ? "border-indigo-500 bg-indigo-500/15 text-indigo-200"
                                                        : "border-slate-800 bg-[#070b14] text-slate-400 hover:text-slate-200"
                                                    }`}
                                            >
                                                <span>{perm}</span>
                                                {active && <Check className="h-3.5 w-3.5 text-indigo-300" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsAddOpen(false)}
                                    className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                                >
                                    Save Role
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}