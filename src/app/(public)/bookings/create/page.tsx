"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import { getFacilityById } from "@/lib/api/facilities";
import { formatTime } from "@/lib/utils/format";
import { BookingsFormData } from "@/lib/types";
import { logger } from "@/lib/utils/logger";
import { createBooking } from "@/lib/api/bookings";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { Label } from "@/components/ui/label";
import { useBookings } from "@/components/providers/bookings-provider";

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const facilityId = searchParams.get("facilityId");
  const submitLabel = "Confirm Booking";
  const today = new Date().toISOString().split("T")[0];
  const { user } = useAuth();
  const { reload } = useBookings();

  const [facility, setFacility] = useState<any>(null);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!facilityId) return;

    const load = async () => {
      const res = await getFacilityById(Number(facilityId));
      setFacility(res);
    };

    load();
  }, [facilityId]);

  function validate(form: FormData): {
    errors: Record<string, string>;
    data?: BookingsFormData;
  } {
    const errs: Record<string, string> = {};

    const userIdStr = (form.get("userId") || "").toString().trim();
    const facilityIdStr = (form.get("facilityId") || "").toString().trim();
    const bookingDate = (form.get("bookingDate") || "").toString().trim();
    const startTime = (form.get("startTime") || "").toString().trim();
    const endTime = (form.get("endTime") || "").toString().trim();

    const userId = Number(userIdStr);
    const facilityId = Number(facilityIdStr);

    if (!userIdStr) errs.userId = "User ID is required";
    if (!facilityIdStr) errs.facilityId = "Facility ID is required";
    if (!bookingDate) errs.bookingDate = "Booking date is required";
    if (!startTime) errs.startTime = "Start time is required";
    if (!endTime) errs.endTime = "End time is required";

    if (bookingDate && startTime && endTime) {
      const startDateTime = new Date(`${bookingDate}T${startTime}`);
      const endDateTime = new Date(`${bookingDate}T${endTime}`);
      if (startDateTime >= endDateTime) {
        errs.endTime = "End time must be after start time";
      }
    }

    if (Object.keys(errs).length) return { errors: errs };

    return {
      errors: {},
      data: {
        userId,
        facilityId,
        bookingDate,
        startTime,
        endTime,
      },
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // call API here
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const { errors, data } = validate(form);
    // logger.log("UserId:", user);
    logger.log("passed validation", { errors, data });
    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    logger.log({
      facilityId,
      date,
      startTime,
      endTime,
    });

    try {
      setIsSubmitting(true);
      setSubmitError(null);
      logger.log("Submitting payload:", data);
      await createBooking(data!);
      await reload();
    } catch (error) {
      setSubmitError("An error occurred while submitting the booking.");
    } finally {
      setIsSubmitting(false);
      router.push("/bookings");
    }
  }

  if (!facility) return <div className="p-6">Loading...</div>;

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">Book Facility</h1>
      </div>
      <div className="flex flex-col w-full max-w-3xl mx-auto gap-6">
        {/* Facility Info */}
        <Card>
          <CardContent className="p-4 flex items-center gap-4 w-full">
            <img
              src={
                facility.imagePath
                  ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${facility.imagePath}`
                  : `https://placehold.co/200x120?text=${facility.name}`
              }
              className="w-32 h-20 object-cover rounded-md"
            />

            <div>
              <p className="font-semibold">{facility.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatTime(facility.openTime)} -{" "}
                {formatTime(facility.closeTime)}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Booking Form */}
        <Card>
          <CardHeader>
            <CardTitle>Booking Details</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col">
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="hidden" name="userId" value={user?.userId} />
              <input type="hidden" name="facilityId" value={facility.id} />
              <div>
                <Label htmlFor="bookingDate" className="text-sm font-medium">
                  Booking Date
                </Label>
                <Input
                  type="date"
                  id="bookingDate"
                  name="bookingDate"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={today}
                />
                {errors.bookingDate && (
                  <p className="text-sm text-destructive">
                    {errors.bookingDate}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime" className="text-sm font-medium">
                    Start Time
                  </Label>
                  <Input
                    type="time"
                    id="startTime"
                    name="startTime"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                  {errors.startTime && (
                    <p className="text-sm text-destructive">
                      {errors.startTime}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="endTime" className="text-sm font-medium">
                    End Time
                  </Label>
                  <Input
                    type="time"
                    id="endTime"
                    name="endTime"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                  {errors.endTime && (
                    <p className="text-sm text-destructive">{errors.endTime}</p>
                  )}
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer"
              >
                {isSubmitting ? "Submitting..." : submitLabel}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
