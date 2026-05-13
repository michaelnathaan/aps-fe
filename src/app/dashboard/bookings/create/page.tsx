"use client";

import BookingsForm from "@/components/bookings/bookings-form";
import { createBooking } from "@/lib/api/bookings";
import { Booking } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function BookingCreatePage() {
    const router = useRouter();

    async function handleSubmit(form: Partial<Booking>) {
        await createBooking(form);
        router.push("/dashboard/bookings");
    }

    return (
        <div className="mx-auto max-w-2xl p-6">
            <h1 className="text-2xl font-bold mb-4">Create Booking</h1>
            <BookingsForm onSubmit={handleSubmit} submitLabel="Create Booking" />
        </div>
    );
}