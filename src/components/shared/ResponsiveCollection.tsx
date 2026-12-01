"use client";

import * as React from "react";
import { LayoutGrid, Table as TableIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewMode = "table" | "cards";

export interface TableColumn<T> {
    key: string;
    label: string;
    className?: string;
    render: (item: T) => React.ReactNode;
}

interface ViewToggleProps {
    view: ViewMode;
    onChange: (view: ViewMode) => void;
}

export function ViewToggle({ view, onChange }: ViewToggleProps) {
    return (
        <div
            className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-900/90 p-1"
            role="group"
            aria-label="Switch view mode"
        >
            <button
                type="button"
                onClick={() => onChange("table")}
                title="Table View"
                aria-label="Table View"
                className={cn(
                    "p-1.5 rounded-md transition-colors",
                    view === "table"
                        ? "bg-indigo-600 text-white"
                        : "text-slate-400 hover:text-white"
                )}
            >
                <TableIcon className="h-4 w-4" />
            </button>
            <button
                type="button"
                onClick={() => onChange("cards")}
                title="Cards View"
                aria-label="Cards View"
                className={cn(
                    "p-1.5 rounded-md transition-colors",
                    view === "cards"
                        ? "bg-indigo-600 text-white"
                        : "text-slate-400 hover:text-white"
                )}
            >
                <LayoutGrid className="h-4 w-4" />
            </button>
        </div>
    );
}

interface ResponsiveCollectionProps<T extends { id: string | number }> {
    items: T[];
    columns: TableColumn<T>[];
    view: ViewMode;
    renderCard: (item: T) => React.ReactNode;
    emptyText?: string;
}

export function ResponsiveCollection<T extends { id: string | number }>({
    items,
    columns,
    view,
    renderCard,
    emptyText = "No data available.",
}: ResponsiveCollectionProps<T>) {
    if (!items.length) {
        return (
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-8 text-center text-sm text-slate-400">
                {emptyText}
            </div>
        );
    }

    return (
        <>
            {/* Desktop Table (when view === "table") */}
            {view === "table" && (
                <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/85">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="border-b border-slate-800 bg-slate-900/90 text-xs uppercase tracking-wider text-slate-400">
                                {columns.map((col) => (
                                    <th
                                        key={col.key}
                                        className={cn("px-4 py-3.5 font-semibold", col.className)}
                                    >
                                        {col.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80 text-slate-200">
                            {items.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-slate-900/60 transition-colors"
                                >
                                    {columns.map((col) => (
                                        <td
                                            key={col.key}
                                            className={cn("px-4 py-3.5 align-middle", col.className)}
                                        >
                                            {col.render(item)}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Cards Grid: always visible on mobile (< md), or on desktop when view === "cards" */}
            <div
                className={cn(
                    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                    view === "table" ? "md:hidden" : "grid"
                )}
            >
                {items.map((item) => (
                    <React.Fragment key={item.id}>{renderCard(item)}</React.Fragment>
                ))}
            </div>
        </>
    );
}