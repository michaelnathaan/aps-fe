"use client";

import { useBookings } from "@/components/providers/bookings-provider";
import { useFacilities } from "@/components/providers/facilities-provider";
import { useUser } from "@/components/providers/user-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingStatus } from "@/lib/types";
import {
  formatDate,
  formatTime,
  getStatusBadgeVariant,
} from "@/lib/utils/format";
import { logger } from "@/lib/utils/logger";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

export default function BookingsPage() {
  const { user } = useUser();
  const { facilities } = useFacilities();
  const { bookings } = useBookings();
  const router = useRouter();

  logger.log("User:", user);
  logger.log("User:", bookings);

  const joinedBookings = useMemo(() => {
    return bookings
      .filter((b) => b.userId === user?.id)
      .map((booking) => ({
        ...booking,
        facility: facilities.find((f) => f.id === booking.facilityId),
      }))
      .sort(
        (a, b) => b.id - a.id, // Sort by ID descending (newest first)
      );
  }, [bookings, facilities, user]);

  logger.log("Joined Bookings:", joinedBookings);
  return (
    <div className="flex">
      <div className="flex flex-col flex-1 gap-4 p-6">
        <h1 className="text-2xl font-bold">Bookings</h1>

        {joinedBookings.length === 0 && (
          <p className="text-muted-foreground">No bookings yet.</p>
        )}

        <div className="flex flex-col w-full gap-4">
          {joinedBookings.map((booking) => (
            <Card
              key={booking.id}
              className="cursor-pointer hover:shadow-md hover:bg-muted/50 transition"
              onClick={() => {
                router.push("/bookings/" + booking.id);
              }}
            >
              <CardContent className="flex items-center justify-between">
                {/* LEFT */}
                <div className="flex flex-col">
                  <p className="font-semibold">
                    {booking.facility!.name || "Facility"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(booking.bookingDate)}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-5">
                  <p className="text-sm font-medium whitespace-nowrap">
                    {formatTime(booking.startTime)} -{" "}
                    {formatTime(booking.endTime)}
                  </p>

                  <Badge
                    variant={getStatusBadgeVariant(
                      booking.status as BookingStatus,
                    )}
                  >
                    {(booking.status as string).charAt(0).toUpperCase() +
                      (booking.status as string).slice(1)}
                  </Badge>

                  <div className="text-muted-foreground text-lg">→</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
