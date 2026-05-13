"use client";
import BookingsList from "@/components/bookings/bookings-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardBookingsPage() {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center mb-0">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold">Bookings</h2>
          <div className="">Manage bookings</div>
        </div>

        <Button
          variant="default"
          className="border-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
          asChild
        >
          <Link href="/dashboard/bookings/create" className="rounded-sm">
            Add Booking
          </Link>
        </Button>
      </div>
      <BookingsList />
    </div>
  );
}
