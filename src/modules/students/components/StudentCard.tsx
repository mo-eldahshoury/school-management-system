"use client";

import { Phone, MapPin, Users, GraduationCap, Trash2 } from "lucide-react";
import type { Student } from "../types";
import { cn } from "@/lib/utils";

interface StudentCardProps {
  student: Student;
  onToggleStatus?: (id: string) => void;
  onDelete?: (id: string) => void;
}

function getInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function StudentCard({
  student,
  onToggleStatus,
  onDelete,
}: StudentCardProps) {
  const initials = getInitials(student.fullName);

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0d1322] p-5 text-slate-100 shadow-sm hover:border-slate-700 transition-colors space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-bold text-indigo-300 border border-indigo-500/25">
            {initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-white truncate">
              {student.fullName}
            </h3>
            <p className="text-xs text-slate-400 truncate">
              {student.username}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleStatus?.(student.id)}
          title="Click to toggle status"
          aria-label={`Toggle status for ${student.fullName}`}
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors shrink-0",
            student.status === "Active"
              ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20"
              : "bg-rose-500/10 text-rose-300 border-rose-500/25 hover:bg-rose-500/20"
          )}
        >
          {student.status}
        </button>
      </div>

      <div className="space-y-2 text-xs text-slate-300 border-t border-slate-800/70 pt-3">
        <div className="flex items-center gap-2 text-indigo-300 font-medium">
          <GraduationCap className="h-3.5 w-3.5 shrink-0" />
          <span>{student.grade}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Parent: {student.parents}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span>{student.phoneNumber}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{student.address}</span>
        </div>
      </div>

      {onDelete && (
        <div className="flex justify-end border-t border-slate-800/70 pt-3">
          <button
            type="button"
            onClick={() => onDelete(student.id)}
            aria-label={`Remove ${student.fullName}`}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/15 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove</span>
          </button>
        </div>
      )}
    </div>
  );
}