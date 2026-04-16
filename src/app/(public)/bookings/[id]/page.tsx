"use client";
import { useBookings } from "@/components/providers/bookings-provider";
import { useFacilities } from "@/components/providers/facilities-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import {
  formatPrice,
  formatTime,
  getStatusBadgeVariant,
} from "@/lib/utils/format";
import { ArrowLeft, Clock } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { cancelBooking } from "@/lib/api/bookings";

export default function BookingsDetailPage() {
  //   const { user } = useAuth();
  const { bookings, reload } = useBookings();
  const { facilities } = useFacilities();
  const router = useRouter();

  const params = useParams();
  const id = Number(params.id);

  const booking = bookings.find((b) => b.id === id);
  const facility = facilities.find((f) => f.id === booking?.facilityId);

  async function handleCancel() {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    await cancelBooking(id);
    await reload();
    router.refresh();
  }

  if (!booking || !facility) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/80 backdrop-blur py-4">
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={async () => {
              await reload();
              router.back();
            }}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">Booking Detail</h1>
        </div>
        <div className="">
          <Badge variant={getStatusBadgeVariant(booking!.status)}>
            {booking!.status.charAt(0).toUpperCase() + booking!.status.slice(1)}
          </Badge>
          {booking!.status === "pending" && (
            <Button
              variant="destructive"
              size="sm"
              className="ml-4"
              onClick={() => {
                handleCancel();
              }}
            >
              Cancel Booking
            </Button>
          )}
        </div>
      </div>
      {/* <pre>{JSON.stringify({ booking, facility }, null, 2)}</pre> */}

      {facility && (
        <Card className="py-5 gap-1 hover:bg-muted/50 cursor-pointer" onClick={() => router.push(`/facilities/${facility.id}`)}>
          <CardHeader>
            <CardTitle>Facility Name</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-xl leading-relaxed text-muted-foreground">
              {facility.name}
            </p>
          </CardContent>
        </Card>
      )}
      {/* Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="py-5 gap-3">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Start Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <p className="text-xl font-semibold">
                {formatTime(booking.startTime || "")}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="py-5  gap-3">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              End Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <p className="text-xl font-semibold">
                {formatTime(booking.endTime || "")}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="py-5 gap-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Price
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold">
              {formatPrice(Number(booking.totalPrice))}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
