"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { BookingsFormData, Slot, User } from "@/lib/types";
import { formatDateInput } from "@/lib/utils/format";
import { logger } from "@/lib/utils/logger";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useFacilities } from "../providers/facilities-provider";
import { useUsers } from "../providers/users-provider";
import { SlotSelector } from "./slot-selector";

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

  const { users } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const { facilities, loading } = useFacilities();
  const [selectedFacilityId, setSelectedFacilityId] = useState<number | null>(
    initialData?.facilityId || null,
  );
  const selectedFacility = facilities.find((f) => f.id === selectedFacilityId);

  const [bookingDate, setBookingDate] = useState(
    formatDateInput(initialData?.bookingDate) || today,
  );

  const [userPopoverOpen, setUserPopoverOpen] = useState(false);

  const [slots, setSlots] = useState<Slot[]>([]);

  const [selectedSlots, setSelectedSlots] = useState<Slot[]>(() => {
    if (initialData?.startTime && initialData?.endTime) {
      return [
        {
          startTime: initialData.startTime,
          endTime: initialData.endTime,
          isAvailable: true,
        },
      ];
    }

    return [];
  });

  const [loadingSlots, setLoadingSlots] = useState(false);

  /* DERIVED RANGE */
  const bookingStart = selectedSlots[0]?.startTime;
  const bookingEnd = selectedSlots[selectedSlots.length - 1]?.endTime;

  const totalHours = selectedSlots.length;
  const totalPrice = totalHours * (selectedFacility?.pricePerHour || 0);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  /* LOAD SLOTS */
  useEffect(() => {
    async function fetchSlots() {
      if (!selectedFacilityId || !bookingDate) {
        setSlots([]);
        setSelectedSlots([]);
        return;
      }

      try {
        setLoadingSlots(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/facilities/${selectedFacilityId}/slots?date=${bookingDate}`,
        );

        if (!res.ok) {
          throw new Error("Failed to fetch slots");
        }

        const data = await res.json();

        setSlots(data.slots || []);

        // reset selection on date/facility change
        setSelectedSlots([]);
      } catch (err) {
        console.error(err);

        setSlots([]);
        setSelectedSlots([]);
      } finally {
        setLoadingSlots(false);
      }
    }

    fetchSlots();
  }, [selectedFacilityId, bookingDate]);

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

    if (!userIdStr || isNaN(userId) || userId <= 0) {
      errs.userId = "User is required";
    }

    if (!facilityIdStr || isNaN(facilityId) || facilityId <= 0) {
      errs.facilityId = "Facility is required";
    }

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { errors, data } = validate(form);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);

      // scroll to first error
      if (errors.userId) {
        document.getElementById("user-section")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      } else if (errors.facilityId) {
        document.getElementById("facility-section")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      } else if (errors.bookingDate) {
        document.getElementById("date-section")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }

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
          {/* USER */}
          <div className="space-y-2" id="user-section">
            <Label>User</Label>

            <Popover open={userPopoverOpen} onOpenChange={setUserPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between"
                >
                  {selectedUser
                    ? `${selectedUser.fullName} (${selectedUser.phoneNumber})`
                    : "Select user"}
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-[var(--radix-popover-trigger-width)]  p-0">
                <Command>
                  <CommandInput placeholder="Search name or phone..." />

                  <CommandList>
                    <CommandEmpty>No user found.</CommandEmpty>

                    <CommandGroup>
                      {users.map((user) => (
                        <CommandItem
                          key={user.id}
                          value={`${user.fullName} ${user.phoneNumber}`}
                          onSelect={() => {
                            setSelectedUser(user);
                            setUserPopoverOpen(false);

                            setErrors((prev) => ({
                              ...prev,
                              userId: "",
                            }));
                          }}
                          className="items-start"
                        >
                          <div className="flex w-full flex-col md:flex-row md:items-center md:justify-between gap-1">
                            <span className="font-medium">{user.fullName}</span>

                            <span className="text-xs text-muted-foreground">
                              {user.phoneNumber}
                            </span>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            <input type="hidden" name="userId" value={selectedUser?.id || ""} />
            {errors.userId && (
              <p className="text-sm text-destructive">{errors.userId}</p>
            )}
          </div>
          {/* FACILITY */}
          <div className="space-y-1 flex flex-col gap-1" id="facility-section">
            <Label>Facility</Label>

            <Select
              value={selectedFacilityId?.toString() || ""}
              onValueChange={(value) => {
                setSelectedFacilityId(Number(value));
                setSelectedSlots([]);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Please select a facility" />
              </SelectTrigger>

              <SelectContent>
                {facilities.map((facility) => (
                  <SelectItem key={facility.id} value={facility.id.toString()}>
                    {facility.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.facilityId && (
              <p className="text-sm text-destructive">{errors.facilityId}</p>
            )}
          </div>

          {/* DATE */}
          <div className="space-y-1 flex flex-col gap-1" id="date-section">
            <Label htmlFor="bookingDate">Booking Date</Label>

            <Input
              min={today}
              id="bookingDate"
              name="bookingDate"
              type="date"
              value={bookingDate}
              onChange={(e) => {
                setBookingDate(e.target.value);
                setSelectedSlots([]);
              }}
            />

            {errors.bookingDate && (
              <p className="text-sm text-destructive">{errors.bookingDate}</p>
            )}
          </div>
          {/* SLOT SELECTION */}
          {selectedFacilityId && (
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
          )}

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
                  Rp {selectedFacility?.pricePerHour.toLocaleString()}/hour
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

          {/* HIDDEN INPUTS FOR SUBMIT */}
          <input
            type="hidden"
            name="facilityId"
            value={selectedFacilityId || ""}
          />

          <input type="hidden" name="startTime" value={bookingStart || ""} />

          <input type="hidden" name="endTime" value={bookingEnd || ""} />

          {/* ERROR */}
          {submitError && (
            <p className="text-sm text-destructive">{submitError}asdwdadwa</p>
          )}

          {/* ACTIONS */}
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
              disabled={isSubmitting || selectedSlots.length === 0}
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
