"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { formatDate, formatTime } from "@/lib/utils/format";
import dayjs from "dayjs";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;

  facilityName: string;
  date: string;
  startTime: string;
  endTime: string;
  totalHours: number;
  totalPrice: number;

  onConfirm: () => void;
  loading?: boolean;
};

export function BookingConfirmationDialog({
  open,
  setOpen,
  facilityName,
  date,
  startTime,
  endTime,
  totalHours,
  totalPrice,
  onConfirm,
  loading,
}: Props) {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Confirm Your Booking
          </AlertDialogTitle>

          <AlertDialogDescription>
            Please review your booking details before confirming.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Facility</span>
            <span>{facilityName}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span>{dayjs(date).format("dddd, DD MMMM YYYY")}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Time</span>
            <span>
              {formatTime(startTime)} → {formatTime(endTime)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Duration</span>
            <span>{totalHours} hour(s)</span>
          </div>

          <div className="flex justify-between font-semibold pt-2 border-t">
            <span>Total</span>
            <span>
              Rp {totalPrice.toLocaleString()}
            </span>
          </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Booking..." : "Confirm"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}