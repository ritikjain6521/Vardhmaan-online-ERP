"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Settings,
  Briefcase,
  Layers,
  Receipt,
  BarChart2,
  BookOpen,
  Banknote,
  Menu
} from "lucide-react";
import { useSettingsStore } from "@/store/settingsStore";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const allNavItems = [
  { name: "Dashboard",        href: "/dashboard",  icon: LayoutDashboard, alwaysShow: true },
  { name: "Customers",        href: "/customers",  icon: Users,           alwaysShow: true },
  { name: "Gov Services",     href: "/services",   icon: FileText,        alwaysShow: true },
  { name: "Accounting",       href: "/accounting", icon: CreditCard,      alwaysShow: true },
  { name: "Borrows (Udhaar)", href: "/borrows",    icon: Banknote,        alwaysShow: true },
  { name: "Billing",          href: "/billing",    icon: Receipt,         alwaysShow: true },
  { name: "Employees",        href: "/employees",  icon: Briefcase,       alwaysShow: true },
  { name: "Task Management",  href: "/tasks",      icon: Layers,          alwaysShow: false, settingKey: "taskManagementEnabled" },
  { name: "Reports",          href: "/reports",    icon: BarChart2,       alwaysShow: true },
  { name: "Guidebook",        href: "/guidebook",  icon: BookOpen,        alwaysShow: true },
  { name: "Settings",         href: "/settings",   icon: Settings,        alwaysShow: true },
];

function SidebarContent() {
  const pathname = usePathname();
  const { taskManagementEnabled } = useSettingsStore();
  const user = useAuthStore((s) => s.user);

  const navItems = allNavItems.filter((item) => {
    if (item.alwaysShow) return true;
    if (item.settingKey === "taskManagementEnabled") return taskManagementEnabled;
    return true;
  });

  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "SA";

  return (
    <>
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 relative overflow-hidden rounded-md bg-white shadow p-1 shrink-0">
            <Image src="/logo.jpg" alt="Vardhman Logo" fill className="object-contain" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent truncate">
            Vardhman ERP
          </h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate">{user?.name || "Super Admin"}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email || "admin@vardhman.com"}</p>
          </div>
        </div>
        <button
          onClick={() => {
            useAuthStore.getState().logout();
            window.location.href = '/login';
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
        >
          Logout
        </button>
      </div>
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-background/50 backdrop-blur-xl h-screen sticky top-0 hidden md:flex flex-col shrink-0">
      <SidebarContent />
    </aside>
  );
}

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger className="md:hidden p-2 rounded-md hover:bg-muted transition-colors mr-2 flex items-center justify-center">
        <Menu className="h-5 w-5" />
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-64 flex flex-col">
        <SidebarContent />
      </SheetContent>
    </Sheet>
  );
}
