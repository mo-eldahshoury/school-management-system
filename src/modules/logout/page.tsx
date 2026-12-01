"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function LogoutPage() {
    const router = useRouter();
    const [loggedOut, setLoggedOut] = React.useState(false);

    function handleConfirmLogout() {
        try {
            window.localStorage.removeItem("erp_auth_session");
        } catch {
            // ignore storage errors
        }
        setLoggedOut(true);
        setTimeout(() => {
            router.push("/home");
        }, 1200);
    }

    return (
        <div className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-10 text-slate-100">
            <div className="w-full max-w-md rounded-2xl border border-slate-800/90 bg-[#0d1322] p-7 space-y-6 shadow-xl text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 border border-rose-500/25 text-rose-300">
                    <LogOut className="h-6 w-6" />
                </div>

                {loggedOut ? (
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 text-emerald-300 text-sm font-semibold">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Signed out successfully</span>
                        </div>
                        <p className="text-xs text-slate-400">
                            Redirecting you back to the workspace...
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="space-y-1.5">
                            <h1 className="text-xl font-bold text-white">Sign Out</h1>
                            <p className="text-sm text-slate-400">
                                Are you sure you want to end your current session?
                            </p>
                        </div>

                        <div className="flex items-center justify-center gap-3 pt-2">
                            <Link
                                href="/home"
                                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-700 px-4 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                <span>Cancel</span>
                            </Link>

                            <button
                                type="button"
                                onClick={handleConfirmLogout}
                                className="inline-flex h-10 items-center gap-2 rounded-xl bg-rose-600 px-5 text-xs font-semibold text-white hover:bg-rose-500 transition-colors"
                            >
                                <LogOut className="h-3.5 w-3.5" />
                                <span>Confirm Logout</span>
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}