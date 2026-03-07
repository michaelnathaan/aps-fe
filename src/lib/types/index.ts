// User types
export interface User {
	id: string;
	email: string;
	name: string;
	avatar?: string;
	role: UserRole;
	createdAt: string;
	updatedAt: string;
}

export type UserRole = "admin" | "user" | "manager";

// Auth types
export interface AuthState {
	isAuthenticated: boolean;
	isLoading: boolean;
	user: User | null;
	token: string | null;
}

// API Response types
export interface ApiResponse<T> {
	data: T;
	message: string;
	success: boolean;
}

export interface PaginatedResponse<T> {
	data: T[];
	meta: {
		total: number;
		page: number;
		limit: number;
		totalPages: number;
	};
}

// Dashboard types
export interface StatCard {
	title: string;
	value: string;
	change: string;
	changeType: "positive" | "negative" | "neutral";
	icon: string;
}

export interface Activity {
	id: number;
	user: string;
	action: string;
	time: string;
	type: "create" | "update" | "delete" | "purchase";
}

// Navigation types
export interface NavItem {
	title: string;
	href: string;
	icon: string;
	badge?: string;
	children?: NavItem[];
}

// Form types
export interface SelectOption {
	label: string;
	value: string;
}
