"use client";

import * as React from "react";
import { ChevronDown, Camera, UserCheck } from "lucide-react";

interface ProfileData {
    name: string;
    role: string;
    avatarUrl: string;
}

const DEFAULT_PROFILE: ProfileData = {
    name: "Mohamed El-Dahshoury",
    role: "Super Admin",
    avatarUrl: "/images/avatar.jpg",
};

const PROFILE_STORAGE_KEY = "erp_admin_profile_v2";

function normalizeAvatarUrl(url: string): string {
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("public/")) {
        return "/" + trimmed.slice("public/".length);
    }
    return trimmed;
}

export function UserProfileMenu() {
    const [profile, setProfile] = React.useState<ProfileData>(DEFAULT_PROFILE);
    const [isOpen, setIsOpen] = React.useState(false);
    const [imgError, setImgError] = React.useState(false);

    // Form states inside quick edit popover
    const [nameInput, setNameInput] = React.useState(DEFAULT_PROFILE.name);
    const [roleInput, setRoleInput] = React.useState(DEFAULT_PROFILE.role);
    const [avatarInput, setAvatarInput] = React.useState(DEFAULT_PROFILE.avatarUrl);

    React.useEffect(() => {
        try {
            const saved = window.localStorage.getItem(PROFILE_STORAGE_KEY);
            if (saved) {
                const parsed: ProfileData = JSON.parse(saved);
                const normalizedUrl = normalizeAvatarUrl(
                    parsed.avatarUrl ?? DEFAULT_PROFILE.avatarUrl
                );
                const merged: ProfileData = {
                    name: parsed.name || DEFAULT_PROFILE.name,
                    role: parsed.role || DEFAULT_PROFILE.role,
                    avatarUrl: normalizedUrl,
                };
                setProfile(merged);
                setNameInput(merged.name);
                setRoleInput(merged.role);
                setAvatarInput(merged.avatarUrl);
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    React.useEffect(() => {
        setImgError(false);
    }, [profile.avatarUrl]);

    function handleSaveProfile(e: React.FormEvent) {
        e.preventDefault();
        const cleanUrl = normalizeAvatarUrl(avatarInput);
        const updated: ProfileData = {
            name: nameInput.trim() || DEFAULT_PROFILE.name,
            role: roleInput.trim() || DEFAULT_PROFILE.role,
            avatarUrl: cleanUrl,
        };
        setProfile(updated);
        setAvatarInput(cleanUrl);
        setImgError(false);
        try {
            window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updated));
        } catch {
            // ignore storage errors
        }
        setIsOpen(false);
    }

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === "string") {
                setAvatarInput(reader.result);
            }
        };
        reader.readAsDataURL(file);
    }

    const initials = profile.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    const showImage = Boolean(profile.avatarUrl) && !imgError;

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-left hover:bg-slate-800/70 transition-colors"
            >
                {showImage ? (
                    <img
                        src={profile.avatarUrl}
                        alt={profile.name}
                        onError={() => setImgError(true)}
                        className="h-9 w-9 rounded-full object-cover border border-indigo-500/40"
                    />
                ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600/25 text-xs font-bold text-indigo-300 border border-indigo-500/35">
                        {initials}
                    </div>
                )}

                <div className="hidden sm:block leading-tight">
                    <p className="text-sm font-semibold text-white">{profile.name}</p>
                    <p className="text-[11px] text-slate-400">{profile.role}</p>
                </div>

                <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-800 bg-[#0d1322] p-4 shadow-2xl z-50 text-slate-100">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Edit Admin Profile
                        </span>
                        <UserCheck className="h-4 w-4 text-indigo-400" />
                    </div>

                    <form onSubmit={handleSaveProfile} className="space-y-3">
                        <div>
                            <label className="block text-xs text-slate-300 mb-1">
                                Display Name
                            </label>
                            <input
                                value={nameInput}
                                onChange={(e) => setNameInput(e.target.value)}
                                className="w-full rounded-lg border border-slate-800 bg-[#070b14] px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs text-slate-300 mb-1">
                                Role / Title
                            </label>
                            <input
                                value={roleInput}
                                onChange={(e) => setRoleInput(e.target.value)}
                                className="w-full rounded-lg border border-slate-800 bg-[#070b14] px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs text-slate-300 mb-1">
                                Photo URL or Upload
                            </label>
                            <div className="flex items-center gap-2">
                                <input
                                    value={avatarInput}
                                    onChange={(e) => setAvatarInput(e.target.value)}
                                    placeholder="/images/avatar.jpg or https://..."
                                    className="flex-1 rounded-lg border border-slate-800 bg-[#070b14] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                                <label className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                                    <Camera className="h-4 w-4" />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800/80">
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg px-3 py-1.5 text-xs text-slate-400 hover:bg-slate-800"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
                            >
                                Save
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}