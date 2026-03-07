"use client";

import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { SidebarProvider } from "@/components/layout/sidebar-context";
import { ProtectedRoute } from "@/components/protected-route";
import { cn } from "@/lib/utils";

import { useSidebar } from "@/components/layout/sidebar-context";

function DashboardContent({ children }: { children: ReactNode }) {
	const { isCollapsed } = useSidebar();

	return (
		<div className="flex min-h-screen flex-col">
			<Sidebar />
			<div
				className={cn(
					"flex flex-1 flex-col transition-all duration-300",
					isCollapsed ? "lg:ml-16" : "lg:ml-64",
				)}
			>
				<Header />
				<main className="flex-1 p-4 lg:p-6">{children}</main>
				<Footer />
			</div>
		</div>
	);
}

export default function DashboardLayout({
	children,
}: {
	children: ReactNode;
}) {
	return (
		<ProtectedRoute>
			<SidebarProvider>
				<DashboardContent>{children}</DashboardContent>
			</SidebarProvider>
		</ProtectedRoute>
	);
}
