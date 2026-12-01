export default function AboutPage() {
    return (
        <div className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 py-10 text-slate-100">
            <div className="w-full max-w-lg rounded-2xl border border-slate-800/90 bg-[#0d1322] p-7 space-y-3 shadow-xl">
                <h1 className="text-xl font-bold text-white">About System</h1>
                <p className="text-sm leading-relaxed text-slate-400">
                    School Management System built with Next.js App Router, Tailwind CSS,
                    and local browser storage.
                </p>
                <p className="text-xs text-slate-500">Version 1.0.0</p>
            </div>
        </div>
    );
}