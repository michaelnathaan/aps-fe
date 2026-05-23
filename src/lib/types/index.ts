// User types
export type UserRole = "guest" | "tenant" | "admin" | "super_admin";

export interface User {
	id: number;
	fullName: string;
	phoneNumber: string;
	role: string;
	isVerifiedTenant: boolean;
	unitNumber?: string;
	createdAt?: string;
	updatedAt?: string;
	//userId for frontend convenience
	userId?: number;
}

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
	id: string;
	user: string;
	action: string;
	time: string;
	timestamp: Date;
	href: string;
	type: "create" | "update" | "delete";
};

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

export interface Facility {
	[key: string]: string | number | boolean | undefined;
	id: number;
	name: string;
	description: string;
	imagePath?: string;
	pricePerHour: number;
	openTime: string;
	closeTime: string;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
}

export interface UserFormData {
	fullName: string;
	phoneNumber: string;
	unitNumber?: string;
	role: UserRole;
	isVerifiedTenant: boolean;
};

export interface FacilityFormData {
	name: string;
	description?: string | null;
	pricePerHour: number;
	openTime: string;
	closeTime: string;
	isActive: boolean;
	image?: File | null;
}

export interface BookingsFormData {
	userId: number;
	facilityId: number;
	bookingDate: string;
	startTime: string;
	endTime: string;
}
export type BookingStatus = "completed" | "pending" | "cancelled" | "confirmed";

export interface Booking {
	id: number;
	fullName: string;
	phoneNumber: string;
	facilityName: string;
	bookingDate: string;
	startTime: string;
	endTime: string;
	status: BookingStatus;
	totalPrice: number;
	createdAt: string;
	updatedAt: string;

	userId?: number;
	facilityId?: number;
}

export interface JoinedBooking extends Booking {
	userName: string;
	facilityName: string;
	phoneNumber: string;
};

export interface ListParams extends Record<string, string | undefined> {
	sort?: string;
	dir?: string;
	page?: string;
	limit?: string;
	search?: string;
}

export interface Props {
	facilities: Facility[];
}

export interface PaginatedResponse<T> {
	data: T[];
	total: number;
};

export interface MiniStatProps {
	label: string;
	value: number;
	href?: string;
	status?: "pending" | "confirmed" | "cancelled" | "users";
};

export interface Slot {
	startTime: string;
	endTime: string;
	isAvailable: boolean;
};

export interface SlotSelectorProps {
  slots: Slot[];
  loading: boolean;
  bookingDate: string;

  selectedSlots: Slot[];
  setSelectedSlots: React.Dispatch<
    React.SetStateAction<Slot[]>
  >;
};