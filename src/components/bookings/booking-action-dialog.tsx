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

type ActionType = "cancel" | "confirm" | "delete";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;

  action: ActionType;
  loading?: boolean;

  onConfirm: () => void;
};

const config = {
  cancel: {
    title: "Cancel Booking",
    description: "This will mark the booking as cancelled.",
    actionText: "Cancel Booking",
  },
  confirm: {
    title: "Confirm Booking",
    description: "This will confirm the booking and notify the user.",
    actionText: "Confirm",
  },
  delete: {
    title: "Delete Booking",
    description: "This action is permanent and cannot be undone.",
    actionText: "Delete",
  },
};

export function BookingActionDialog({
  open,
  setOpen,
  action,
  onConfirm,
  loading,
}: Props) {
  const cfg = config[action];

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{cfg.title}</AlertDialogTitle>
          <AlertDialogDescription>{cfg.description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer">
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={onConfirm}
            disabled={loading}
            className={`cursor-pointer text-white !bg-[#ED1C24] !hover:bg-red-700
            ${action === "confirm" ? "!bg-emerald-600 !hover:bg-emerald-700" : ""}
            ${action === "cancel" ? "!bg-yellow-500 !hover:bg-yellow-600" : ""}
            `}
          >
            {loading ? "Processing..." : cfg.actionText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
