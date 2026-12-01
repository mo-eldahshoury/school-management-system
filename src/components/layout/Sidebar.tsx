"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Calendar,
  BookOpen,
  Settings,
  LogOut,
  Info,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarSubItem {
  title: string;
  url: string;
}

interface SidebarNavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  child: SidebarSubItem[];
}

const items: SidebarNavItem[] = [
  { title: "Dashboard", url: "/home", icon: Home, child: [] },
  {
    title: "Teachers",
    url: "/teachers",
    icon: Users,
    child: [
      { title: "Add Teacher", url: "/teachers/add" },
      { title: "View Teachers", url: "/teachers/view" },
    ],
  },
  {
    title: "Students",
    url: "/students",
    icon: Users,
    child: [
      { title: "Attendance", url: "/students/davomat" },
      { title: "Students List", url: "/students/list" },
      { title: "Active", url: "/students/aktiv" },
      { title: "Archive", url: "/students/arxiv" },
      { title: "Parents", url: "/students/parent" },
    ],
  },
  {
    title: "HR",
    url: "/classes",
    icon: Calendar,
    child: [
      { title: "Roles", url: "/classes/rol" },
      { title: "Employees", url: "/classes/xodim" },
    ],
  },
  {
    title: "Courses",
    url: "/lessons",
    icon: BookOpen,
    child: [
      { title: "Add Lesson", url: "/lessons/add" },
      { title: "View Lessons", url: "/lessons/view" },
    ],
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    child: [
      { title: "Profile Settings", url: "/settings/profile" },
      { title: "Account Settings", url: "/settings/account" },
    ],
  },
  { title: "Logout", url: "/logout", icon: LogOut, child: [] },
  { title: "About", url: "/about", icon: Info, child: [] },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(true);

  const sidebarContent = (
    <div className="flex h-full w-64 flex-col bg-slate-950 text-slate-200 border-r border-slate-800">
      {/* Header + Toggle Button */}
      <div className="flex items-start justify-between gap-2 px-4 py-4 border-b border-slate-800 bg-slate-950">
        <div className="flex items-center gap-3">
          <img
            width={38}
            height={38}
            src="/icons/SidebarLogo.svg"
            alt="Sidebar logo"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="text-sm font-bold leading-snug text-white">
            School Management System
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          title="Close sidebar"
          aria-label="Close sidebar"
          className="p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white transition-colors shrink-0 mt-0.5"
        >
          <PanelLeftClose className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3.5 space-y-1.5 text-sm">
        {items.map((item) => (
          <SidebarNavRow
            key={item.title}
            item={item}
            pathname={pathname}
            onNavigate={() => {
              if (typeof window !== "undefined" && window.innerWidth < 768) {
                setIsOpen(false);
              }
            }}
          />
        ))}
      </nav>
    </div>
  );

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        title="Open sidebar"
        aria-label="Open sidebar"
        className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl border border-indigo-500/50 bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xl hover:bg-indigo-500 transition-colors"
      >
        <PanelLeftOpen className="h-4 w-4" />
        <span>Menu</span>
      </button>
    );
  }

  return (
    <>
      {/* Mobile Overlay */}
      <div className="fixed inset-0 z-40 flex md:hidden">
        <div
          className="fixed inset-0 bg-black/70"
          onClick={() => setIsOpen(false)}
        />
        <div className="relative z-50 h-full">{sidebarContent}</div>
      </div>

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden md:block shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>
    </>
  );
}

function SidebarNavRow({
  item,
  pathname,
  onNavigate,
}: {
  item: SidebarNavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const Icon = item.icon;
  const hasChildren = item.child.length > 0;
  const isChildActive = hasChildren
    ? item.child.some((sub) => pathname === sub.url)
    : false;
  const isDirectActive = pathname === item.url;

  const [expanded, setExpanded] = React.useState(isDirectActive || isChildActive);

  React.useEffect(() => {
    if (isDirectActive || isChildActive) {
      setExpanded(true);
    }
  }, [isDirectActive, isChildActive]);

  if (!hasChildren) {
    return (
      <Link
        href={item.url}
        onClick={onNavigate}
        className={cn(
          "flex items-center w-full px-3 py-2.5 rounded-md transition-colors",
          isDirectActive
            ? "bg-indigo-600 text-white font-medium"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        )}
      >
        <Icon className="h-5 w-5 mr-3 shrink-0" />
        <span>{item.title}</span>
      </Link>
    );
  }

  return (
    <div>
      <div
        className={cn(
          "flex items-center justify-between w-full rounded-md transition-colors",
          isDirectActive || isChildActive
            ? "bg-slate-800/90 text-white font-medium"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        )}
      >
        <Link
          href={item.url}
          onClick={onNavigate}
          className="flex flex-1 items-center px-3 py-2.5 text-left"
        >
          <Icon className="h-5 w-5 mr-3 text-indigo-400 shrink-0" />
          <span>{item.title}</span>
        </Link>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={`Toggle ${item.title} menu`}
          className="p-2.5 text-slate-400 hover:text-white"
        >
          <ChevronRight
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              expanded && "rotate-90"
            )}
          />
        </button>
      </div>

      {expanded && (
        <div className="pl-7 mt-1.5 space-y-1 border-l border-slate-800 ml-5">
          {item.child.map((subItem) => {
            const isSubActive = pathname === subItem.url;
            return (
              <Link
                key={subItem.url}
                href={subItem.url}
                onClick={onNavigate}
                className={cn(
                  "block text-xs sm:text-[13px] rounded-md px-3 py-2 transition-colors",
                  isSubActive
                    ? "bg-indigo-600/20 text-indigo-300 font-medium"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                )}
              >
                {subItem.title}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}