"use client";
import { Separator } from "@radix-ui/react-separator";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import Navigation from "../ui/navigation";
import { LogOut, User } from "lucide-react";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useUser } from "../providers/user-provider";
import { Avatar, AvatarFallback } from "../ui/avatar";

export function PublicHeader() {
  const router = useRouter();
  const { user: authUser, authenticated, logout } = useAuth();
  const { user: profile } = useUser();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background px-4 transition-all duration-300 lg:px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold">Permata Senayan</h1>
      </div>
      <div className="flex items-center h-full gap-3">
        <Navigation label="Home" value="/" />
        <Navigation label="Facilities" value="/facilities" />
        {authenticated && <Navigation label="Bookings" value="/bookings" />}
      </div>
      <div className="flex items-center gap-3">
        {profile?.role === "super_admin" || profile?.role === "admin" ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard")}
          >
            Dashboard
          </Button>
        ) : null}

        <Separator orientation="vertical" className="mx-2 h-6" />

        <ThemeToggle />

        <Separator orientation="vertical" className="mx-2 h-6" />
        {authenticated ? (
          <>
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
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              aria-label="Logout"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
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
          // <DropdownMenu>
          //   <DropdownMenuTrigger asChild>
          //     <Button variant="ghost">Login</Button>
          //   </DropdownMenuTrigger>
          //   <DropdownMenuContent align="end">
          //     <DropdownMenuItem onClick={() => router.push("/login")}>
          //       Login
          //     </DropdownMenuItem>
          //     <DropdownMenuItem onClick={() => router.push("/register")}>
          //       Register
          //     </DropdownMenuItem>
          //   </DropdownMenuContent>
          // </DropdownMenu>
        )}
      </div>
    </header>
  );
}
