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
import { BookingsFormData, Slot } from "@/lib/types";
import { logger } from "@/lib/utils/logger";
import { createBooking } from "@/lib/api/bookings";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { Label } from "@/components/ui/label";
import { useBookings } from "@/components/providers/bookings-provider";
import dayjs from "dayjs";
import { SlotSelector } from "@/components/bookings/slot-selector";
import { BookingConfirmationDialog } from "@/components/bookings/booking-confirmation-dialog";

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const facilityId = searchParams.get("facilityId");
  const submitLabel = "Confirm Booking";
  const today = new Date().toISOString().split("T")[0];
  const MAX_ADVANCE_DAYS = Number(
    process.env.NEXT_PUBLIC_MAX_ADVANCE_DAYS || 7,
  );
  const maxDate = dayjs().add(MAX_ADVANCE_DAYS, "day").format("YYYY-MM-DD");
  const { user } = useAuth();
  const { reload } = useBookings();

  const [facility, setFacility] = useState<any>(null);
  const [bookingDate, setBookingDate] = useState(today);

  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [selectedSlots, setSelectedSlots] = useState<Slot[]>([]);
  const bookingStart = selectedSlots[0]?.startTime;
  const bookingEnd = selectedSlots[selectedSlots.length - 1]?.endTime;

  const totalHours = selectedSlots.length;
  const totalPrice = totalHours * (facility?.pricePerHour || 0);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingData, setPendingData] = useState<BookingsFormData | null>(null);

  useEffect(() => {
    if (!facilityId) return;

    const load = async () => {
      const res = await getFacilityById(Number(facilityId));
      setFacility(res);
    };

    load();
  }, [facilityId]);

  /* LOAD SLOTS */
  useEffect(() => {
    if (!facilityId || !bookingDate) return;

    const loadSlots = async () => {
      try {
        setLoadingSlots(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/facilities/${facilityId}/slots?date=${bookingDate}`,
        );

        const data = await res.json();

        setSlots(data.slots);

        // optional:
        // clear selected slot when date changes
        setSelectedSlots([]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingSlots(false);
      }
    };

    loadSlots();
  }, [facilityId, bookingDate]);

  function validate(form: FormData): {
    errors: Record<string, string>;
    data?: BookingsFormData;
  } {
    const errs: Record<string, string> = {};

    const userIdStr = (form.get("userId") || "").toString().trim();

    const facilityIdStr = (form.get("facilityId") || "").toString().trim();

    const bookingDate = (form.get("bookingDate") || "").toString().trim();

    const userId = Number(userIdStr);
    const facilityId = Number(facilityIdStr);

    if (!userIdStr) errs.userId = "User ID is required";

    if (!facilityIdStr) errs.facilityId = "Facility ID is required";

    if (!bookingDate) errs.bookingDate = "Booking date is required";

    if (selectedSlots.length === 0) {
      errs.slot = "Please select at least one slot";
    }

    if (!bookingStart || !bookingEnd) {
      errs.slot = "Invalid slot selection";
    }

    if (Object.keys(errs).length) {
      return { errors: errs };
    }

    return {
      errors: {},
      data: {
        userId,
        facilityId,
        bookingDate,
        startTime: bookingStart,
        endTime: bookingEnd,
      },
    };
  }

  async function submitBooking(data: BookingsFormData) {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await createBooking(data);
      await reload();
      router.push("/bookings");
    } catch (error: any) {
      setSubmitError(
        error?.data?.message ||
          "An error occurred while submitting the booking.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  //   // call API here
  //   e.preventDefault();

  //   const form = new FormData(e.currentTarget);
  //   logger.log("Form data:", Object.fromEntries(form.entries()));
  //   const { errors, data } = validate(form);
  //   // logger.log("UserId:", user);
  //   logger.log("passed validation", { errors, data });
  //   if (Object.keys(errors).length > 0) {
  //     setErrors(errors);
  //     return;
  //   }

  //   logger.log({
  //     facilityId,
  //     date: bookingDate,
  //   });

  //   try {
  //     setIsSubmitting(true);
  //     setSubmitError(null);
  //     logger.log("Submitting payload:", data);
  //     await createBooking(data!);
  //     await reload();
  //   } catch (error) {
  //     setSubmitError("An error occurred while submitting the booking.");
  //   } finally {
  //     setIsSubmitting(false);
  //     router.push("/bookings");
  //   }
  // }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const { errors, data } = validate(form);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    setPendingData(data!); // store for modal
    setConfirmOpen(true); // open modal
  }

  const handleConfirm = async () => {
    if (!pendingData) return;

    await submitBooking(pendingData);
    setConfirmOpen(false);
  };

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
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  min={today}
                  max={maxDate}
                />
                {errors.bookingDate && (
                  <p className="text-sm text-destructive">
                    {errors.bookingDate}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Available Slots</Label>

                  {loadingSlots && (
                    <p className="text-sm text-muted-foreground">
                      Loading slots...
                    </p>
                  )}
                </div>

                <SlotSelector
                  slots={slots}
                  loading={loadingSlots}
                  bookingDate={bookingDate}
                  selectedSlots={selectedSlots}
                  setSelectedSlots={setSelectedSlots}
                />

                {selectedSlots.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Please select at least one slot.
                  </p>
                )}
              </div>

              {selectedSlots.length > 0 && (
                <div className="rounded-xl border bg-muted/40 p-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Selected Time</span>

                    <span className="font-medium">
                      {bookingStart?.slice(0, 5)}
                      {" → "}
                      {bookingEnd?.slice(0, 5)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>

                    <span className="font-medium">
                      {totalHours} hour
                      {totalHours > 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Rate</span>

                    <span className="font-medium">
                      Rp {facility.pricePerHour.toLocaleString()}/hour
                    </span>
                  </div>

                  <div className="border-t pt-2 flex items-center justify-between">
                    <span className="font-semibold">Total</span>

                    <span className="text-lg font-bold">
                      Rp {totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}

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
      <BookingConfirmationDialog
        open={confirmOpen}
        setOpen={setConfirmOpen}
        facilityName={facility?.name}
        date={bookingDate}
        startTime={bookingStart}
        endTime={bookingEnd}
        totalHours={selectedSlots.length}
        totalPrice={totalPrice}
        onConfirm={handleConfirm}
        loading={isSubmitting}
      />
    </div>
  );
}
