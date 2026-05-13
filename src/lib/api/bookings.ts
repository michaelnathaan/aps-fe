import { cleanParams } from "../utils/format";
import { apiClient } from "@/lib/api/api-client";
import { Booking, ListParams, PaginatedResponse } from "@/lib/types";

export const getBookings = (params?: ListParams) =>
  apiClient.get<Booking[]>("/api/bookings", {
    params: cleanParams(params),
  });

export const getBookingById = (id: number) => {
  return apiClient.get<Booking>(`/api/bookings/${id}`);
};

export const createBooking = (data: Partial<Booking>) =>
  apiClient.post<Booking>("/api/bookings", data);

export const updateBooking = (id: number, data: Partial<Booking>) =>
  apiClient.patch<Booking>(`/api/bookings/${id}`, data);

export const confirmBooking = (id: number) =>
  apiClient.put<Booking>(`/api/bookings/${id}/confirm`);

export const cancelBooking = (id: number) =>
  apiClient.delete<Booking>(`/api/bookings/${id}`);

export const deleteBooking = (id: number) =>
  apiClient.delete<void>(`/api/bookings/${id}/hard`);
