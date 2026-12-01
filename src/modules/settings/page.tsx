"use client";

import * as React from "react";
import { CheckCircle2, Shield, User, Bell, Sliders } from "lucide-react";

const STORAGE_KEY = "erp_system_settings_v1";

interface SystemSettings {
    schoolName: string;
    adminName: string;
    adminEmail: string;
    academicYear: string;
    emailNotifications: boolean;
    autoSaveDrafts: boolean;
}

const DEFAULT_SETTINGS: SystemSettings = {
    schoolName: "Al-Noor International School",
    adminName: "Mohamed El-Dahshoury",
    adminEmail: "admin@school.edu",
    academicYear: "2026 / 2027",
    emailNotifications: true,
    autoSaveDrafts: true,
};

export default function SettingsPage() {
    const [settings, setSettings] = React.useState<SystemSettings>(DEFAULT_SETTINGS);
    const [saved, setSaved] = React.useState(false);

    React.useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    function handleSave(e: React.FormEvent) {
        e.preventDefault();
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch {
            // ignore storage errors
        }
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    }

    return (
        <div className="min-h-[calc(100vh-80px)] w-full p-6 lg:p-8 text-slate-100">
            <div className="mx-auto max-w-5xl space-y-6">
                <div className="border-b border-slate-800/80 pb-5">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        System & Profile Settings
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Configure school details, administrator profile, and workspace preferences
                    </p>
                </div>

                {saved && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Settings saved successfully.</span>
                    </div>
                )}

                <form
                    onSubmit={handleSave}
                    className="rounded-2xl border border-slate-800/90 bg-[#0d1322] p-6 sm:p-7 space-y-6 shadow-xl"
                >
                    {/* Profile Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-300 border-b border-slate-800/80 pb-2.5 mb-4">
                            <User className="h-4 w-4" />
                            <span>Profile & School Information</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-4">
                                    Administrator Name
                                </label>
                                <input
                                    value={settings.adminName}
                                    onChange={(e) =>
                                        setSettings({ ...settings, adminName: e.target.value })
                                    }
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-4">
                                    Administrator Email
                                </label>
                                <input
                                    type="email"
                                    value={settings.adminEmail}
                                    onChange={(e) =>
                                        setSettings({ ...settings, adminEmail: e.target.value })
                                    }
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    School / Institution Name
                                </label>
                                <input
                                    value={settings.schoolName}
                                    onChange={(e) =>
                                        setSettings({ ...settings, schoolName: e.target.value })
                                    }
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
                                    Academic Year
                                </label>
                                <input
                                    value={settings.academicYear}
                                    onChange={(e) =>
                                        setSettings({ ...settings, academicYear: e.target.value })
                                    }
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Preferences Section */}
                    <div className="space-y-3 pt-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-300 border-b border-slate-800/80 pb-2.5">
                            <Sliders className="h-4 w-4" />
                            <span>Preferences</span>
                        </div>

                        <label className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#070b14] p-4 cursor-pointer">
                            <div className="flex items-center gap-3">
                                <Bell className="h-4 w-4 text-indigo-400" />
                                <div>
                                    <p className="text-sm font-medium text-white">
                                        System & Activity Notifications
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Receive alerts for staff and course updates
                                    </p>
                                </div>
                            </div>
                            <input
                                type="checkbox"
                                checked={settings.emailNotifications}
                                onChange={(e) =>
                                    setSettings({ ...settings, emailNotifications: e.target.checked })
                                }
                                className="h-4 w-4 accent-indigo-600"
                            />
                        </label>

                        <label className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#070b14] p-4 cursor-pointer">
                            <div className="flex items-center gap-3">
                                <Shield className="h-4 w-4 text-indigo-400" />
                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Local Browser Persistence
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Keep module changes saved in local storage
                                    </p>
                                </div>
                            </div>
                            <input
                                type="checkbox"
                                checked={settings.autoSaveDrafts}
                                onChange={(e) =>
                                    setSettings({ ...settings, autoSaveDrafts: e.target.checked })
                                }
                                className="h-4 w-4 accent-indigo-600"
                            />
                        </label>
                    </div>

                    <div className="flex justify-end border-t border-slate-800/80 pt-5">
                        <button
                            type="submit"
                            className="h-11 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
                        >
                            Save Settings
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}