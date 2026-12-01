"use client";

import * as React from "react";
import { UserPlus, Loader2 } from "lucide-react";
import type {
  CreateStudentInput,
  StudentGender,
  StudentStatus,
} from "../types";

interface StudentFormProps {
  initialValues?: Partial<CreateStudentInput>;
  onSubmit: (data: CreateStudentInput) => Promise<void> | void;
  onCancel?: () => void;
  submitLabel?: string;
}

export function StudentForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = "Save Student",
}: StudentFormProps) {
  const [fullName, setFullName] = React.useState(initialValues?.fullName ?? "");
  const [email, setEmail] = React.useState(initialValues?.email ?? "");
  const [grade, setGrade] = React.useState(
    initialValues?.grade ?? "Grade 10 - A"
  );
  const [status, setStatus] = React.useState<StudentStatus>(
    initialValues?.status ?? "Active"
  );
  const [phoneNumber, setPhoneNumber] = React.useState(
    initialValues?.phoneNumber ?? ""
  );
  const [parents, setParents] = React.useState(initialValues?.parents ?? "");
  const [gender, setGender] = React.useState<StudentGender>(
    initialValues?.gender ?? "Male"
  );
  const [birthday, setBirthday] = React.useState(initialValues?.birthday ?? "");
  const [address, setAddress] = React.useState(initialValues?.address ?? "");
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    setFullName(initialValues?.fullName ?? "");
    setEmail(initialValues?.email ?? "");
    setGrade(initialValues?.grade ?? "Grade 10 - A");
    setStatus(initialValues?.status ?? "Active");
    setPhoneNumber(initialValues?.phoneNumber ?? "");
    setParents(initialValues?.parents ?? "");
    setGender(initialValues?.gender ?? "Male");
    setBirthday(initialValues?.birthday ?? "");
    setAddress(initialValues?.address ?? "");
    setError(null);
  }, [initialValues]);

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !parents.trim()) {
      setError("Please fill in both Full Name and Parents / Guardian.");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      await onSubmit({
        fullName: fullName.trim(),
        email: email.trim() || undefined,
        grade: grade.trim() || "Grade 10 - A",
        status,
        phoneNumber: phoneNumber.trim() || "+20 100 000 0000",
        parents: parents.trim(),
        gender,
        birthday: birthday.trim() || "January 01, 2010",
        address: address.trim() || "Cairo, Egypt",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="rounded-2xl border border-slate-800/90 bg-[#0d1322] p-6 sm:p-8 text-slate-100 shadow-xl space-y-6"
    >
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="student-full-name"
            className="block text-xs font-medium text-slate-300"
          >
            Full Name <span className="text-rose-400">*</span>
          </label>
          <input
            id="student-full-name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Adam Mohamed"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-email"
            className="block text-xs font-medium text-slate-300"
          >
            Email Address
          </label>
          <input
            id="student-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="adam@school.edu"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-grade"
            className="block text-xs font-medium text-slate-300"
          >
            Grade / Class
          </label>
          <input
            id="student-grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="e.g. Grade 10 - A"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-parents"
            className="block text-xs font-medium text-slate-300"
          >
            Parents / Guardian <span className="text-rose-400">*</span>
          </label>
          <input
            id="student-parents"
            required
            value={parents}
            onChange={(e) => setParents(e.target.value)}
            placeholder="e.g. Mohamed Hassan"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-phone"
            className="block text-xs font-medium text-slate-300"
          >
            Phone Number
          </label>
          <input
            id="student-phone"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+20 100 000 0000"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-gender"
            className="block text-xs font-medium text-slate-300"
          >
            Gender
          </label>
          <select
            id="student-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as StudentGender)}
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-status"
            className="block text-xs font-medium text-slate-300"
          >
            Status
          </label>
          <select
            id="student-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as StudentStatus)}
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="student-birthday"
            className="block text-xs font-medium text-slate-300"
          >
            Birthday
          </label>
          <input
            id="student-birthday"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            placeholder="e.g. May 10, 2010"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label
            htmlFor="student-address"
            className="block text-xs font-medium text-slate-300"
          >
            Address
          </label>
          <input
            id="student-address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. Cairo, Egypt"
            className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-5">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UserPlus className="h-4 w-4" />
          )}
          <span>{submitLabel}</span>
        </button>
      </div>
    </form>
  );
}