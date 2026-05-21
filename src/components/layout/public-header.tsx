"use client";
import { Separator } from "@radix-ui/react-separator";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import Navigation from "../ui/navigation";
import {
  LogOut,
  User,
  Menu,
  ChevronDown,
  LayoutDashboard,
  CalendarDays,
} from "lucide-react";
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
      <div className="mx-auto h-full grid grid-cols-3 items-center px-4 lg:px-6 h-full">
        {/* LEFT */}
        <div className="flex items-center">
          <h1 className="text-lg font-bold tracking-tight">Permata Senayan</h1>
        </div>

        {/* CENTER */}
        <div className="flex items-center justify-center h-full">
          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center justify-center gap-6 h-full">
            <Navigation label="Home" value="/" />
            <Navigation label="Facilities" value="/facilities" />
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
                        : "Menu"}

                  <ChevronDown className="h-4 w-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="center">
                <DropdownMenuItem onClick={() => router.push("/")}>
                  Home
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => router.push("/facilities")}>
                  Facilities
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-end gap-2 h-full">
          <ThemeToggle />

          {/* DESKTOP ACTIONS */}
          <div className="flex items-center gap-3">
            {authenticated && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center">
                    <Avatar className="h-8 w-8">
                      {/* <AvatarImage src={profile?.avatarUrl} /> */}
                      <AvatarFallback>
                        {profile?.fullName
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-64 p-0 pb-1">
                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <Avatar className="h-10 w-10">
                        {/* <AvatarImage src={profile?.avatarUrl} /> */}
                        <AvatarFallback>
                          {profile?.fullName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>

                      {/* User info */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold leading-none">
                            {profile?.fullName}
                          </p>

                          {(profile?.role === "super_admin" ||
                            profile?.role === "admin") && (
                            <button
                              onClick={() =>
                                router.push(
                                  `/dashboard/users/${profile?.id}/edit`,
                                )
                              }
                              className="text-xs text-primary hover:underline"
                            >
                              Edit
                            </button>
                          )}
                        </div>

                        <p className="text-xs text-muted-foreground">
                          as {profile?.role}
                        </p>

                        <p className="text-xs text-muted-foreground mt-1">
                          {profile?.phoneNumber}
                        </p>
                      </div>
                    </div>
                  </div>

                  {authenticated && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => router.push("/bookings")}
                      >
                        <CalendarDays className="mr-2 h-4 w-4" />
                        Bookings
                      </DropdownMenuItem>
                    </>
                  )}

                  {(profile?.role === "super_admin" ||
                    profile?.role === "admin") && (
                    <>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={() => router.push("/dashboard")}
                        className="cursor-pointer"
                      >
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </DropdownMenuItem>
                    </>
                  )}

                  <DropdownMenuSeparator />

                  <DropdownMenuItem onClick={logout} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* MOBILE DROPDOWN */}
          {/* <div className="md:hidden">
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
          </div> */}
        </div>
      </div>
    </header>
  );
}
