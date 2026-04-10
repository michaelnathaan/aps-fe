"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBookingById } from "@/lib/api/bookings";
import { Booking, BookingStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import {
  formatDate,
  formatDateTime,
  formatPrice,
  formatTime,
} from "@/lib/utils/format";
import { useFacilities } from "@/components/providers/facilities-provider";
import { useUsers } from "@/components/providers/users-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BookingDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { users } = useUsers();
  const { facilities } = useFacilities();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getBookingById(Number(id))
      .then(setBooking)
      .finally(() => setLoading(false));
  }, [id]);

  const userMap = Object.fromEntries(users.map((u) => [u.id, u]));
  const facilityMap = Object.fromEntries(facilities.map((f) => [f.id, f]));

  const joinedBooking = {
    ...booking,
    userName: booking?.userId ? userMap[booking.userId]?.fullName : "-",
    phoneNumber: booking?.userId ? userMap[booking.userId]?.phoneNumber : "-",
    facilityName: booking?.facilityId
      ? facilityMap[booking.facilityId]?.name
      : "-",
  };

  const getStatusBadgeVariant = (status: BookingStatus) => {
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

  if (loading)
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );

  if (!booking)
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Booking not found.</p>
        <Button variant="outline" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/80 backdrop-blur py-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">Booking #{joinedBooking.id}</h1>
          <Badge variant={getStatusBadgeVariant(booking.status)}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* USER */}
        <Card
          className="cursor-pointer hover:bg-muted/50 transition-colors gap-3"
          onClick={() => router.push(`/dashboard/users/${booking.userId}`)}
        >
          <CardHeader>
            <CardTitle>User Information</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Booker Name</p>
              <p className="font-semibold">{joinedBooking.userName}</p>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Phone Number</p>
              <p className="font-semibold">{joinedBooking.phoneNumber}</p>
            </div>
          </CardContent>
        </Card>

        {/* FACILITY */}
        <Card
          className="cursor-pointer hover:bg-muted/50 transition-colors gap-3"
          onClick={() =>
            router.push(`/dashboard/facilities/${booking.facilityId}`)
          }
        >
          <CardHeader>
            <CardTitle>Facility</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="font-semibold">{joinedBooking.facilityName}</p>
          </CardContent>
        </Card>

        {/* SCHEDULE */}
        <Card className="gap-3">
          <CardHeader>
            <CardTitle>Schedule</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Date + Price */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Booking Date</p>
                <p className="font-semibold">
                  {formatDate(booking.bookingDate)}
                </p>
              </div>

              <div className="space-y-1 text-right">
                <p className="text-sm text-muted-foreground">Total Price</p>
                <p className="font-semibold">
                  {formatPrice(booking.totalPrice)}
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-center justify-between rounded-md border px-4 py-3">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Start Time</p>
                <p className="font-medium">{formatTime(booking.startTime)}</p>
              </div>

              <span className="text-muted-foreground">→</span>

              <div className="space-y-1 text-right">
                <p className="text-xs text-muted-foreground">End Time</p>
                <p className="font-medium">{formatTime(booking.endTime)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SYSTEM */}
        <Card className="gap-3">
          <CardHeader>
            <CardTitle>System Info</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Created</p>
              <p className="font-semibold">
                {formatDateTime(booking.createdAt)}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Updated</p>
              <p className="font-semibold">
                {formatDateTime(booking.updatedAt)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
