"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { BookingsFormData } from "@/lib/types";
import { formatDateInput } from "@/lib/utils/format";
import { logger } from "@/lib/utils/logger";

interface BookingFormProps {
  initialData?: {
    userId?: number;
    facilityId?: number;
    bookingDate?: string;
    startTime?: string;
    endTime?: string;
    description?: string;
    isActive?: boolean;
    imagePath?: string;
  };
  onSubmit: (data: BookingsFormData) => Promise<void>;
  submitLabel?: string;
  isEdit?: boolean;
  onImageRemove?: () => void;
}

export default function BookingsForm({
  initialData,
  onSubmit,
  submitLabel = "Save",
  isEdit = false,
}: BookingFormProps) {
  const router = useRouter();

  const today = new Date().toISOString().split("T")[0];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { errors, data } = validate(form);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError(null);
      logger.log("Submitting payload:", data);
      await onSubmit(data!);
    } catch (err: any) {
      if (err.data.message) {
        setSubmitError(err.data.message);
      } else {
        setSubmitError("Failed to save booking. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6 pt-6">
          {/* User ID */}
          <div className="space-y-1 flex flex-col gap-1">
            <Label htmlFor="userId">User ID</Label>
            <Input
              id="userId"
              name="userId"
              type="number"
              defaultValue={initialData?.userId}
              placeholder="e.g. 1"
            />
            {errors.userId && (
              <p className="text-sm text-destructive">{errors.userId}</p>
            )}
          </div>

          {/* Facility ID */}
          <div className="space-y-1 flex flex-col gap-1">
            <Label htmlFor="facilityId">Facility ID</Label>
            <Input
              id="facilityId"
              name="facilityId"
              type="number"
              defaultValue={initialData?.facilityId}
              placeholder="e.g. 2"
            />
            {errors.facilityId && (
              <p className="text-sm text-destructive">{errors.facilityId}</p>
            )}
          </div>

          {/* Booking Date */}
          <div className="space-y-1 flex flex-col gap-1">
            <Label htmlFor="bookingDate">Booking Date</Label>
            <Input
              min={today}
              id="bookingDate"
              name="bookingDate"
              type="date"
              defaultValue={formatDateInput(initialData?.bookingDate)}
            />
            {errors.bookingDate && (
              <p className="text-sm text-destructive">{errors.bookingDate}</p>
            )}
          </div>

          {/* Start & End Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 flex flex-col gap-1">
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                name="startTime"
                type="time"
                defaultValue={initialData?.startTime || "06:00"}
              />
              {errors.startTime && (
                <p className="text-sm text-destructive">{errors.startTime}</p>
              )}
            </div>

            <div className="space-y-1 flex flex-col gap-1">
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                name="endTime"
                type="time"
                defaultValue={initialData?.endTime || "23:59"}
              />
              {errors.endTime && (
                <p className="text-sm text-destructive">{errors.endTime}</p>
              )}
            </div>
          </div>

          {submitError && (
            <p className="text-sm text-destructive">{submitError}</p>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button
              className="cursor-pointer"
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer"
            >
              {isSubmitting ? "Submitting..." : submitLabel}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
