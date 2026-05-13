"use client";

import BookingsForm from "@/components/bookings/bookings-form";
import { getBookingById, updateBooking } from "@/lib/api/bookings";
import { Booking, BookingsFormData } from "@/lib/types";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function BookingEditPage() {
  const router = useRouter();
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetch = async () => {
      try {
        const data = await getBookingById(Number(id));
        setBooking(data);
      } catch {
        alert("Failed to load booking.");
        router.push("/dashboard/bookings");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  async function handleSubmit(form: BookingsFormData) {
    await updateBooking(Number(id), form);
    router.push(`/dashboard/bookings/${id}`);
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Booking</h1>
      <BookingsForm initialData={booking || undefined} onSubmit={handleSubmit} submitLabel="Save Changes" />
    </div>
  );
}
