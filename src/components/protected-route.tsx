"use client";

import { useEffect, type ReactNode } from "react";

// import { useKeycloak } from "@/lib/auth/keycloak-provider";

import { useAuth } from "@/lib/auth/jwt-auth-provider";


interface ProtectedRouteProps {
	children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
	// const { initialized, authenticated, login } = useKeycloak();
	const { initialized, authenticated, login } = useAuth();

	useEffect(() => {
		if (initialized && !authenticated) {
			login();
		}
	}, [initialized, authenticated, login]);

	// Show loading while Keycloak initializes
	if (!initialized) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="flex flex-col items-center gap-4">
					<div
						className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"
						role="status"
						aria-label="Loading"
					/>
					<p className="text-muted-foreground">Loading...</p>
				</div>
			</div>
		);
	}

	// Show loading while redirecting to login
	if (!authenticated) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="flex flex-col items-center gap-4">
					<div
						className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"
						role="status"
						aria-label="Redirecting to login"
					/>
					<p className="text-muted-foreground">Redirecting to login...</p>
				</div>
			</div>
		);
	}

	return <>{children}</>;
}
