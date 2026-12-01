"use client";

import * as React from "react";
import { CheckCircle2, Lock, Mail } from "lucide-react";

const ACCOUNT_STORAGE_KEY = "erp_account_settings_v1";

interface AccountData {
    email: string;
    username: string;
    twoFactorEnabled: boolean;
    sessionTimeoutMinutes: string;
}

const DEFAULT_ACCOUNT: AccountData = {
    email: "admin@school.edu",
    username: "dahshoury_admin",
    twoFactorEnabled: true,
    sessionTimeoutMinutes: "30",
};

export default function AccountSettingsPage() {
    const [account, setAccount] = React.useState<AccountData>(DEFAULT_ACCOUNT);
    const [newPassword, setNewPassword] = React.useState("");
    const [saved, setSaved] = React.useState(false);

    React.useEffect(() => {
        try {
            const raw = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
            if (raw) {
                setAccount({ ...DEFAULT_ACCOUNT, ...JSON.parse(raw) });
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
        } catch {
            // ignore storage errors
        }
        setNewPassword("");
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    }

    return (
        <div className="min-h-[calc(100vh-80px)] w-full px-4 py-8 sm:px-6 lg:py-10 text-slate-100">
            <div className="mx-auto max-w-2xl space-y-7">
                <div className="border-b border-slate-800/80 pb-5 space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        <Lock className="h-4 w-4" />
                        <span>Account Settings</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        Account Settings
                    </h1>
                    <p className="text-sm text-slate-400">
                        Manage login credentials, security preferences, and active session rules
                    </p>
                </div>

                {saved && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Account settings saved.</span>
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-slate-800/90 bg-[#0d1322] p-6 sm:p-8 space-y-6 shadow-xl"
                >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Account Email
                            </label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                                <input
                                    type="email"
                                    value={account.email}
                                    onChange={(e) =>
                                        setAccount({ ...account, email: e.target.value })
                                    }
                                    className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] pl-10 pr-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Username
                            </label>
                            <input
                                value={account.username}
                                onChange={(e) =>
                                    setAccount({ ...account, username: e.target.value })
                                }
                                className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                New Password
                            </label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="••••••••"
                                className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Session Timeout (Minutes)
                            </label>
                            <select
                                value={account.sessionTimeoutMinutes}
                                onChange={(e) =>
                                    setAccount({
                                        ...account,
                                        sessionTimeoutMinutes: e.target.value,
                                    })
                                }
                                className="h-11 w-full rounded-xl border border-slate-800 bg-[#070b14] px-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
                            >
                                <option value="15">15 Minutes</option>
                                <option value="30">30 Minutes</option>
                                <option value="60">60 Minutes</option>
                            </select>
                        </div>
                    </div>

                    <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-[#070b14] px-4 py-4 cursor-pointer">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-white">
                                Two-Factor Authentication (2FA)
                            </p>
                            <p className="text-xs text-slate-400">
                                Require an extra verification step on sign-in
                            </p>
                        </div>
                        <input
                            type="checkbox"
                            checked={account.twoFactorEnabled}
                            onChange={(e) =>
                                setAccount({ ...account, twoFactorEnabled: e.target.checked })
                            }
                            className="h-4 w-4 accent-indigo-600 shrink-0"
                        />
                    </label>

                    <div className="flex justify-end border-t border-slate-800/80 pt-5">
                        <button
                            type="submit"
                            className="h-11 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
                        >
                            Save Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}