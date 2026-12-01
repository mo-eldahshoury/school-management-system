"use client";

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
  type LucideIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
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

interface SidebarItemProps {
  item: SidebarNavItem;
  pathname: string;
}

const items: SidebarNavItem[] = [
  {
    title: "Dashboard",
    url: "/home",
    icon: Home,
    child: [],
  },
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
  {
    title: "Logout",
    url: "/logout",
    icon: LogOut,
    child: [],
  },
  {
    title: "About",
    url: "/about",
    icon: Info,
    child: [],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="bg-slate-950 text-slate-200 border-r border-slate-800 w-64 h-screen">
      <SidebarContent className="bg-slate-950 h-screen">
        <SidebarGroup>
          <SidebarGroupLabel className="font-bold pt-8 pl-3 pb-8 border-b gap-3 border-slate-800 text-white sticky top-0 bg-slate-950 z-50">
            <img
              width={40}
              height={40}
              src="/icons/SidebarLogo.svg"
              alt="Sidebar logo"
              className="inline-block"
            />
            <span className="text-white text-sm ml-2">
              School Management System
            </span>
          </SidebarGroupLabel>

          <SidebarGroupContent className="mt-2">
            <SidebarMenu className="text-xs space-y-1">
              {items.map((item) => (
                <SidebarItem
                  key={item.title}
                  item={item}
                  pathname={pathname}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function SidebarItem({ item, pathname }: SidebarItemProps) {
  const Icon = item.icon;
  const hasChildren = Array.isArray(item.child) && item.child.length > 0;
  const isChildActive = hasChildren
    ? item.child.some((sub: SidebarSubItem) => pathname === sub.url)
    : false;
  const isDirectActive = pathname === item.url;

  if (!hasChildren) {
    return (
      <Link
        href={item.url}
        className={cn(
          "flex items-center w-full p-2.5 rounded-md transition-colors",
          isDirectActive
            ? "bg-indigo-600 text-white font-medium"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        )}
      >
        <Icon className="h-4 w-4 mr-2.5 shrink-0" />
        <span>{item.title}</span>
      </Link>
    );
  }

  return (
    <Collapsible defaultOpen={isDirectActive || isChildActive}>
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
          className="flex flex-1 items-center p-2.5 text-left"
        >
          <Icon className="h-4 w-4 mr-2.5 text-indigo-400 shrink-0" />
          <span>{item.title}</span>
        </Link>

        <CollapsibleTrigger asChild>
          <button
            type="button"
            aria-label={`Toggle ${item.title} menu`}
            className="p-2.5 text-slate-400 hover:text-white group"
          >
            <ChevronRight className="h-4 w-4 transition-transform duration-200 ease-in-out group-data-[state=open]:rotate-90" />
          </button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent>
        <div className="pl-7 mt-1 space-y-1 border-l border-slate-800 ml-4">
          {item.child.map((subItem: SidebarSubItem) => {
            const isSubActive = pathname === subItem.url;
            return (
              <SidebarMenuSubItem key={subItem.url} className="list-none">
                <Link
                  href={subItem.url}
                  className={cn(
                    "block text-xs rounded-md px-2.5 py-1.5 transition-colors",
                    isSubActive
                      ? "bg-indigo-600/20 text-indigo-300 font-medium"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                  )}
                >
                  {subItem.title}
                </Link>
              </SidebarMenuSubItem>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}