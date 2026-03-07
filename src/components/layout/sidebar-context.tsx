"use client";

import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";

interface SidebarContextType {
	isCollapsed: boolean;
	isMobileOpen: boolean;
	toggleCollapse: () => void;
	toggleMobile: () => void;
	closeMobile: () => void;
}

const SidebarContext = createContext<SidebarContextType | null>(null);

interface SidebarProviderProps {
	children: ReactNode;
	defaultCollapsed?: boolean;
}

export function SidebarProvider({
	children,
	defaultCollapsed = false,
}: SidebarProviderProps) {
	const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const toggleCollapse = useCallback(() => {
		setIsCollapsed((prev) => !prev);
	}, []);

	const toggleMobile = useCallback(() => {
		setIsMobileOpen((prev) => !prev);
	}, []);

	const closeMobile = useCallback(() => {
		setIsMobileOpen(false);
	}, []);

	const value = useMemo(
		() => ({
			isCollapsed,
			isMobileOpen,
			toggleCollapse,
			toggleMobile,
			closeMobile,
		}),
		[isCollapsed, isMobileOpen, toggleCollapse, toggleMobile, closeMobile],
	);

	return (
		<SidebarContext.Provider value={value}>
			{children}
		</SidebarContext.Provider>
	);
}

export function useSidebar(): SidebarContextType {
	const context = useContext(SidebarContext);
	if (!context) {
		throw new Error("useSidebar must be used within a SidebarProvider");
	}
	return context;
}
