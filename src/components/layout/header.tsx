"use client";

import { LogOut, Menu, User } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useKeycloak } from "@/lib/auth/keycloak-provider";
import { cn } from "@/lib/utils";

import { useSidebar } from "./sidebar-context";

export function Header() {
	const { isCollapsed, toggleMobile } = useSidebar();
	const { authenticated, logout } = useKeycloak();

	return (
		<header
			className={cn(
				"sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background px-4 transition-all duration-300 lg:px-6",
				isCollapsed ? "lg:ml-16" : "lg:ml-64",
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
				<ThemeToggle />

				<Separator orientation="vertical" className="mx-2 h-6" />

				{authenticated && (
					<>
						<Button
							variant="ghost"
							size="icon"
							aria-label="User profile"
						>
							<User className="h-5 w-5" aria-hidden="true" />
						</Button>

						<Button
							variant="ghost"
							size="icon"
							onClick={logout}
							aria-label="Logout"
						>
							<LogOut className="h-5 w-5" aria-hidden="true" />
						</Button>
					</>
				)}
			</div>
		</header>
	);
}
