"use client";
import { Separator } from "@radix-ui/react-separator";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import Navigation from "../ui/navigation";
import { LogOut, User, Menu, ChevronDown } from "lucide-react";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useUser } from "../providers/user-provider";
import { Avatar, AvatarFallback } from "../ui/avatar";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function PublicHeader() {
  const router = useRouter();
  const { user: authUser, authenticated, logout } = useAuth();
  const { user: profile } = useUser();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 h-16 border-b bg-background backdrop-blur py-0 transition-all duration-300">
      <div className="max-w-7xl mx-auto h-full grid grid-cols-3 items-center px-4 lg:px-6">
        {/* LEFT */}
        <div className="flex items-center">
          <h1 className="text-lg font-bold tracking-tight">Permata Senayan</h1>
        </div>

        {/* CENTER */}
        <div className="flex items-center justify-center">
          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center justify-center gap-6 h-full">
            <Navigation label="Home" value="/" />
            <Navigation label="Facilities" value="/facilities" />
            {authenticated && <Navigation label="Bookings" value="/bookings" />}
          </div>

          {/* MOBILE DROPDOWN */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  {pathname === "/"
                    ? "Home"
                    : pathname.startsWith("/facilities")
                      ? "Facilities"
                      : pathname.startsWith("/bookings")
                        ? "Bookings"
                        : "Menu"}

                  <ChevronDown className="h-4 w-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="center">
                <DropdownMenuItem onClick={() => router.push("/")}>
                  Home
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push("/facilities")}>
                  Facilities
                </DropdownMenuItem>

                {authenticated && (
                  <DropdownMenuItem onClick={() => router.push("/bookings")}>
                    Bookings
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-3">
            {authenticated ? (
              <>
                <Avatar className="h-9 w-9">
                  <AvatarFallback>
                    {profile?.fullName
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>

                <Button variant="ghost" size="icon" onClick={logout}>
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/login")}
              >
                Login
              </Button>
            )}
          </div>

          {/* MOBILE DROPDOWN */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                {(profile?.role === "super_admin" ||
                  profile?.role === "admin") && (
                  <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                    Dashboard
                  </DropdownMenuItem>
                )}

                {authenticated && (
                  <>
                    <DropdownMenuSeparator />

                    <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                  </>
                )}

                {!authenticated && (
                  <DropdownMenuItem onClick={() => router.push("/login")}>
                    Login
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
