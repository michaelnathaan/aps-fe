"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useKeycloak } from "@/lib/auth/keycloak-provider";

export default function LoginPage() {
	const { initialized, authenticated, login } = useKeycloak();
	const router = useRouter();

	useEffect(() => {
		// Auto redirect to dashboard if authenticated (or auth bypassed)
		if (initialized && authenticated) {
			router.push("/dashboard");
		}
	}, [initialized, authenticated, router]);

	// Show loading only briefly while checking auth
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

	// Redirecting state
	if (authenticated) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="flex flex-col items-center gap-4">
					<div
						className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"
						role="status"
						aria-label="Redirecting"
					/>
					<p className="text-muted-foreground">Redirecting to dashboard...</p>
				</div>
			</div>
		);
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4">
			<Card className="w-full max-w-md">
				<CardHeader className="text-center">
					<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
						<Image
							src="/logo_red.png"
							alt="Polytron EV Logo"
							width={64}
							height={64}
							priority
						/>
					</div>
					<CardTitle className="text-2xl">
						{process.env.NEXT_PUBLIC_APP_NAME}
					</CardTitle>
					<CardDescription>
						Sign in to access the admin panel
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Button className="w-full" size="lg" onClick={login}>
						Sign in with SSO
					</Button>
					<p className="mt-4 text-center text-xs text-muted-foreground">
						Powered by Keycloak SSO
					</p>
				</CardContent>
			</Card>
		</div>
	);
}
