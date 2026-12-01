"use client";

import React from "react";
import { Bell, Search, MessageCircle, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { UserProfileMenu } from "./UserProfileMenu";

export function Navbar() {
  const pathname = usePathname();
  const pathnames = pathname.split("/").filter((x) => x);

  return (
    <header className="flex items-center justify-between bg-[#09090B] text-white px-7 py-3 border-b border-slate-800/80 shadow-md sticky top-0 z-50">
      {/* Breadcrumb Section */}
      <div className="hidden md:flex items-center text-sm text-gray-400 space-x-2">
        <Link href="/" className="hover:text-white cursor-pointer">
          Dashboard
        </Link>
        {pathnames.map((value, index) => {
          const href = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return (
            <React.Fragment key={href}>
              <span>{">"}</span>
              {isLast ? (
                <span className="text-white">
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </span>
              ) : (
                <Link href={href} className="hover:text-white cursor-pointer">
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="flex items-center space-x-2 sm:space-x-3 ml-auto">
        <button
          type="button"
          className="p-2 rounded-full text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>

        <button
          type="button"
          className="p-2 rounded-full text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
          aria-label="Bell"
        >
          <Bell className="w-5 h-5" />
        </button>

        <button
          type="button"
          className="p-2 rounded-full text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
          aria-label="Message"
        >
          <MessageCircle className="w-5 h-5" />
        </button>

        <UserProfileMenu />

        <Link
          href="/settings"
          className="p-2 rounded-full text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
        </Link>
      </div>
    </header>
  );
}