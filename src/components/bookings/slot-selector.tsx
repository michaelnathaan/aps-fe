import { SlotSelectorProps } from "@/lib/types";
import { Button } from "../ui/button";

export function SlotSelector({
  slots,
  loading,
  bookingDate,
  selectedSlots,
  setSelectedSlots,
}: SlotSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {loading
        ? Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-14 rounded-xl bg-muted animate-pulse"
            />
          ))
        : slots.map((slot) => {
            const todayStr =
              new Date().toISOString().split("T")[0];

            const now = new Date();

            const slotStart = new Date(
              `${bookingDate}T${slot.startTime}`,
            );

            const isPastSlot =
              bookingDate === todayStr &&
              slotStart <= now;

            const isSelected = selectedSlots.some(
              (s) =>
                s.startTime === slot.startTime &&
                s.endTime === slot.endTime,
            );

            const handleSlotClick = () => {
              if (!slot.isAvailable || isPastSlot)
                return;

              // deselect clicked last slot
              if (
                isSelected &&
                selectedSlots[selectedSlots.length - 1]
                  ?.startTime === slot.startTime
              ) {
                setSelectedSlots((prev) =>
                  prev.slice(0, -1),
                );
                return;
              }

              // first slot
              if (selectedSlots.length === 0) {
                setSelectedSlots([slot]);
                return;
              }

              const lastSlot =
                selectedSlots[selectedSlots.length - 1];

              // contiguous selection
              if (
                lastSlot.endTime === slot.startTime
              ) {
                setSelectedSlots([
                  ...selectedSlots,
                  slot,
                ]);
                return;
              }

              // reset selection
              setSelectedSlots([slot]);
            };

            return (
              <Button
                key={`${slot.startTime}-${slot.endTime}`}
                type="button"
                variant={
                  isSelected ? "default" : "outline"
                }
                disabled={
                  !slot.isAvailable || isPastSlot
                }
                onClick={handleSlotClick}
                className="
                  h-14 rounded-xl
                  justify-center
                  font-medium
                  transition-all
                "
              >
                {slot.startTime.slice(0, 5)}
                {" — "}
                {slot.endTime.slice(0, 5)}
              </Button>
            );
          })}
    </div>
  );
}