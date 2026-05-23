"use client";

import { Globe, LayoutDashboard, LogOut, Menu, User } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
// import { useKeycloak } from "@/lib/auth/keycloak-provider";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { useUser } from "../providers/user-provider";
import { cn } from "@/lib/utils";

import { useSidebar } from "./sidebar-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect } from "react";
import { logger } from "@/lib/utils/logger";

export function Header() {
  const { isCollapsed, toggleMobile } = useSidebar();
  const { user: authUser, authenticated, logout } = useAuth();
  const { user: profile } = useUser();

  //   const { user } = {
  // 	name: "John Doe",
  // 	role: "Admin",
  // 	storeId: "12345",
  // 	phoneNumber: "+62 812-3456-7890",
  //   };

  const router = useRouter();
  // const { authenticated, logout } = useKeycloak();

  useEffect(() => {
    logger.log("authUser:", authUser);
    logger.log("profile:", profile);
  }, [authUser, profile]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background px-4 transition-all duration-300 lg:px-6",
      )}
    >
      <div className="flex items-center gap-3">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={toggleMobile}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/")}
          className="hidden md:flex"
        >
          Main Site
        </Button>

        <Separator orientation="vertical" className="mx-2 h-6" />

        <ThemeToggle />

        <Separator orientation="vertical" className="mx-2 h-6" />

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

            <DropdownMenuContent align="end" className="w-64 p-0">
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

                      <button
                        onClick={() =>
                          router.push(`/dashboard/users/${profile?.id}/edit`)
                        }
                        className="text-xs text-primary hover:underline"
                      >
                        Edit
                      </button>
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

              <div className="border-t p-2">
                <DropdownMenuItem
                  onClick={() => router.push("/")}
                  className="cursor-pointer"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  Main Site
                </DropdownMenuItem>
              </div>

              <div className="border-t p-2">
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
