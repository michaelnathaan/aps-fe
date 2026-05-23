import { BookingStatus } from "../types";

export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export function formatDateTime(dateString: string): string {
    if (!dateString) return "N/A";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid date";

    const formattedDate = date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    const formattedTime = date.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
    });
    return `${formattedDate} ${formattedTime}`;
}

export function formatPrice(price: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);
}

export function formatTime(time?: string | null): string {
  if (!time) return "-";
  return time.slice(0, 5);
}

export function formatDateInput(
    value?: string | Date | null
): string {
    const date = value
        ? (typeof value === "string" ? new Date(value) : value)
        : new Date(); // fallback to today

    if (isNaN(date.getTime())) {
        return new Date().toISOString().split("T")[0];
    }

    return date.toISOString().split("T")[0];
}

export function formatTimeAgo(date: Date | string | number): string {
    const now = new Date().getTime();
    const time = new Date(date).getTime();

    const diff = now - time;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    if (weeks < 5) return `${weeks}w ago`;
    if (months < 12) return `${months}mo ago`;
    return `${years}y ago`;
}

export function formatRole(role: string): string {
    return role
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export const getStatusBadgeVariant = (status: BookingStatus) => {
    switch (status) {
        case "completed":
            return "default";
        case "pending":
            return "secondary";
        case "cancelled":
            return "destructive";
        default:
            return "default";
    }
};

export function cleanParams(params?: Record<string, any>) {
    if (!params) return undefined;
    return Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v !== undefined && v !== "")
    );
}