# School Management System 

A modern, modular **School Management System** web application built with **Next.js (App Router)**, **Tailwind CSS**, **shadcn/ui**, **Lucide React**, and `localStorage` persistence.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Styling & UI:** Tailwind CSS, shadcn/ui, Lucide React
- **State & Persistence:** React hooks + browser `localStorage`
- **Language:** TypeScript

## Key Features & Modules
- **Dashboard:** Main workspace overview and navigation.
- **Teachers & Students:** Core management interfaces and sub-routes.
- **HR:** Roles and Employees management.
- **Courses:** Add, filter, and manage courses/lessons with live updates.
- **Settings:** System settings, Profile Settings (`/settings/profile`), and Account Settings (`/settings/account`).
- **Logout & About:** Session sign-out flow and system overview page.

## Project Structure
```text
src/
├── app/          # Next.js App Router pages & route proxies
├── components/   # Shared UI & sidebar components
└── modules/      # Feature modules (courses, settings, logout, about, etc.)
