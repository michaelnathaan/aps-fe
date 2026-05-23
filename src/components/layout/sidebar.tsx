"use client";

import {
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  Settings,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { useSidebar } from "./sidebar-context";
import { useAuth } from "@/lib/auth/jwt-auth-provider";

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["super_admin", "admin", "staff"],
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: Users,
    roles: ["super_admin" , "admin"],
  },
  {
    title: "Facilities",
    href: "/dashboard/facilities",
    icon: Building2,
    roles: ["super_admin", "admin"],
  },
  {
    title: "Bookings",
    href: "/dashboard/bookings",
    icon: CalendarCheck,
    roles: ["super_admin", "admin", "staff"],
  },
];

function NavLink({
  href,
  icon: Icon,
  title,
  isCollapsed,
}: {
  href: string;
  icon: typeof Home;
  title: string;
  isCollapsed: boolean;
}) {
  const pathName = usePathname();
  const isActive =
    href === "/dashboard"
      ? pathName === "/dashboard"
      : pathName.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-sm px-3 py-2 text-sm font-medium transition-all duration-150",
        isActive
          ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isCollapsed && "justify-center px-2",
      )}
    >
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      {!isCollapsed && <span>{title}</span>}
    </Link>
  );
}

function SidebarContent({
  isCollapsed,
  isHovered,
}: {
  isCollapsed: boolean;
  isHovered: boolean;
}) {
  const { toggleCollapse } = useSidebar();
  const { user } = useAuth(); // ← move here
  const showExpanded = !isCollapsed || isHovered;
  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(user?.role ?? ""),
  );

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div
        className={cn(
          "flex h-16 items-center justify-between border-b border-sidebar-border px-4",
          !showExpanded && "justify-center px-2",
        )}
      >
        {showExpanded ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex w-full items-center justify-between overflow-hidden"
          >
            <Link
              href="/dashboard"
              className="flex items-center gap-2 overflow-hidden"
            >
              <Image
                src="/logo.png"
                alt="Permata Senayan"
                width={40}
                height={40}
                className="shrink-0"
              />
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, delay: 0.1 }}
                className="whitespace-nowrap font-bold text-sidebar-foreground"
              >
                Permata Senayan
              </motion.span>
            </Link>
            {/* Chevron Toggle - based on permanent state */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCollapse}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <AnimatePresence mode="wait">
                {isCollapsed ? (
                  <motion.div
                    key="right"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="left"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        ) : (
          /* Collapsed: Show logo, chevron only on hover */
          <div className="flex flex-col items-center gap-2">
            <Link href="/dashboard">
              <Image
                src="/logo.png"
                alt="Permata Senayan"
                width={32}
                height={32}
                className="shrink-0"
              />
            </Link>
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleCollapse}
                    aria-label="Expand sidebar"
                    className="h-7 w-7"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {filteredNavItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              icon={item.icon}
              title={item.title}
              isCollapsed={!showExpanded}
            />
          ))}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        <p
          className={cn(
            "text-sm text-muted-foreground",
            !showExpanded && "text-center",
          )}
        >
          {!showExpanded ? "v1.0" : `v${process.env.NEXT_PUBLIC_APP_VERSION}`}
        </p>
      </div>
    </div>
  );
}

export function Sidebar() {
  const { isCollapsed, isMobileOpen, closeMobile } = useSidebar();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className={cn(
          "hidden h-screen border-r border-sidebar-border bg-sidebar lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block",
        )}
        initial={false}
        animate={{
          width: isCollapsed && !isHovered ? 64 : 256,
        }}
        transition={{
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1], // Cubic bezier for smooth easing
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <SidebarContent isCollapsed={isCollapsed} isHovered={isHovered} />
      </motion.aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={closeMobile}>
        <SheetContent side="left" className="w-64 p-0 [&>button]:hidden">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <SidebarContent isCollapsed={false} isHovered={false} />
        </SheetContent>
      </Sheet>
    </>
  );
}

export { useSidebar } from "./sidebar-context";
