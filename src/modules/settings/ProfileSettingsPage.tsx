"use client";

import * as React from "react";
import { CheckCircle2, User } from "lucide-react";

const PROFILE_STORAGE_KEY = "erp_profile_settings_v1";

interface ProfileData {
    fullName: string;
    roleTitle: string;
    bio: string;
    phone: string;
}

const DEFAULT_PROFILE: ProfileData = {
    fullName: "Mohamed El-Dahshoury",
    roleTitle: "Super Admin & Software Engineer",
    bio: "Managing school operations, courses, and staff records.",
    phone: "+20 100 000 0000",
};

export default function ProfileSettingsPage() {
    const [profile, setProfile] = React.useState<ProfileData>(DEFAULT_PROFILE);
    const [saved, setSaved] = React.useState(false);

    React.useEffect(() => {
        try {
            const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
            if (raw) {
                setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(raw) });
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
        } catch {
            // ignore storage errors
        }
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    }

    return (
        <div className="min-h-[calc(100vh-80px)] w-full px-4 py-8 sm:px-6 lg:py-10 text-slate-100">
            <div className="mx-auto max-w-2xl space-y-7">
                <div className="border-b border-slate-800/80 pb-5 space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        <User className="h-4 w-4" />
                        <span>Profile Settings</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        Profile Settings
                    </h1>
                    <p className="text-sm text-slate-400">
                        Update your personal profile details and contact information
                    </p>
                </div>

                {saved && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Profile settings saved.</span>
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-slate-800/90 bg-[#0d1322] p-6 sm:p-8 space-y-6 shadow-xl"
                >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Full Name
                            </label>
                            <input
                                value={profile.fullName}
                                onChange={(e) =>
                                    setProfile({ ...profile, fullName: e.target.value })
                                }
                                className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Role / Title
                            </label>
                            <input
                                value={profile.roleTitle}
                                onChange={(e) =>
                                    setProfile({ ...profile, roleTitle: e.target.value })
                                }
                                className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Phone Number
                            </label>
                            <input
                                value={profile.phone}
                                onChange={(e) =>
                                    setProfile({ ...profile, phone: e.target.value })
                                }
                                className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Bio
                            </label>
                            <textarea
                                rows={4}
                                value={profile.bio}
                                onChange={(e) =>
                                    setProfile({ ...profile, bio: e.target.value })
                                }
                                className="w-full rounded-xl border border-slate-800 bg-[#070b14] p-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end border-t border-slate-800/80 pt-5">
                        <button
                            type="submit"
                            className="h-11 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
                        >
                            Save Profile
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}