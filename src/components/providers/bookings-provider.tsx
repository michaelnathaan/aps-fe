"use client";
import { getBookings } from "@/lib/api/bookings";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { Booking } from "@/lib/types";
import { logger } from "@/lib/utils/logger";
import { useEffect, createContext, useState, useContext } from "react";

const BookingsContext = createContext<{
  bookings: Booking[];
  reload: () => Promise<void>;
  loading: boolean;
} | null>(null);

export function BookingsProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { authenticated, user } = useAuth();

  const load = async () => {
    if (!authenticated) return;
    if (user?.role !== "super_admin" && user?.role !== "admin") return;

    logger.log("Loading bookings...");
    setLoading(true);
    const res = await getBookings();
    setBookings(res);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [authenticated, user]);

  return (
    <BookingsContext.Provider value={{ bookings, reload: load, loading }}>
      {children}
    </BookingsContext.Provider>
  );
}

export const useBookings = () => {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be inside BookingsProvider");
  return ctx;
};
