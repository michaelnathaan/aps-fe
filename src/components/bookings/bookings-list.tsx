"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { DataTable, Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import {
  cancelBooking,
  confirmBooking,
  deleteBooking,
  getBookings,
} from "@/lib/api/bookings";
import {
  Booking,
  BookingStatus,
  Facility,
  JoinedBooking,
  ListParams,
  User,
} from "@/lib/types";
import {
  formatDate,
  formatDateTime,
  formatPrice,
  formatTime,
  getStatusBadgeVariant,
} from "@/lib/utils/format";
import { useRouter, useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { useBookings } from "../providers/bookings-provider";
import { useUsers } from "../providers/users-provider";
import { useFacilities } from "../providers/facilities-provider";
import { FilterPanel } from "../ui/filter-panel";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { logger } from "@/lib/utils/logger";
import { BookingActionDialog } from "./booking-action-dialog";

export default function BookingsList() {
  const router = useRouter();
  const params = useSearchParams();
  const { users } = useUsers();
  const { facilities } = useFacilities();
  const { bookings, reload, loading } = useBookings();
  const searchRef = useRef<HTMLInputElement>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<"cancel" | "confirm" | "delete">(
    "cancel",
  );

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [filters, setFilters] = useState({
    facilityName: "",
    userName: "",
    phoneNumber: "",
    status: "",
    startDate: "",
    endDate: "",
    search: "",
  });

  const usersMap = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u])),
    [users],
  );

  const facilitiesMap = useMemo(
    () => Object.fromEntries(facilities.map((f) => [f.id, f])),
    [facilities],
  );

  const joinedBookings = useMemo(() => {
    return bookings.map((b) => {
      return {
        ...b,
        userName: usersMap[b.userId as number]?.fullName ?? `User ${b.userId}`,
        phoneNumber: usersMap[b.userId as number]?.phoneNumber ?? "-",
        facilityName:
          facilitiesMap[b.facilityId as number]?.name ??
          `Facility ${b.facilityId}`,
      };
    });
  }, [bookings, usersMap, facilitiesMap]);

  const filteredBookings = useMemo(() => {
    return joinedBookings.filter((b) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          b.id.toString().toLowerCase().includes(q) ||
          b.userId?.toString().toLowerCase().includes(q) ||
          b.facilityId?.toString().toLowerCase().includes(q) ||
          b.status.toLowerCase().includes(q) ||
          b.userName?.toLowerCase().includes(q) ||
          b.phoneNumber?.toLowerCase().includes(q) ||
          b.facilityName?.toLowerCase().includes(q);

        if (!match) return false;
      }

      if (filters.phoneNumber && b.phoneNumber !== filters.phoneNumber)
        return false;
      if (filters.facilityName && b.facilityName !== filters.facilityName)
        return false;
      if (filters.userName && b.userName !== filters.userName) return false;

      const bookingDate = new Date(b.bookingDate).toLocaleDateString("en-CA");

      if (filters.startDate && bookingDate < filters.startDate) return false;
      if (filters.endDate && bookingDate > filters.endDate) return false;

      if (filters.status && b.status !== filters.status) return false;

      // logger.log({
      //   filters,
      //   bookingDateRaw: b.bookingDate,
      //   bookingDateParsed: new Date(b.bookingDate),
      //   bookingDateISO: new Date(b.bookingDate).toISOString().slice(0, 10),
      //   startDate: filters.startDate,
      //   endDate: filters.endDate,
      // });
      return true;
    });
  }, [joinedBookings, filters]);

  const loadData = async () => {
    reload();
  };

  useEffect(() => {
    if (params) {
      logger.log("Received params:", params);
      const status = params.get("status") ?? "";
      const range = params.get("range") ?? "";
      const bookerName = params.get("bookerName") ?? "";

      if (range && range === "today") {
        const today = new Date().toLocaleDateString("en-CA");
        setFilters((prev) => ({
          ...prev,
          startDate: today,
          endDate: today,
        }));
      }

      if (bookerName) {
        setFilters((prev) => ({
          ...prev,
          userName: bookerName,
        }));
      }

      if (status) {
        setFilters((prev) => ({
          ...prev,
          status: status,
        }));
      }
    }
  }, [params]);

  useEffect(() => {
    loadData();
  }, []);

  function openAction(id: number, type: typeof actionType) {
    setSelectedId(id);
    setActionType(type);
    setDialogOpen(true);
  }

  async function handleAction() {
    if (!selectedId) return;

    try {
      if (actionType === "cancel") {
        await cancelBooking(selectedId);
      }

      if (actionType === "confirm") {
        await confirmBooking(selectedId);
      }

      if (actionType === "delete") {
        await deleteBooking(selectedId);
      }

      reload();
    } finally {
      setDialogOpen(false);
    }
  }

  // async function handleCancel(id: number) {
  //   if (!confirm("Are you sure you want to cancel this booking?")) return;
  //   await cancelBooking(id);
  //   // Refresh all data

  //   reload();
  // }

  // async function handleConfirm(id: number) {
  //   if (!confirm("Are you sure you want to confirm this booking?")) return;
  //   await confirmBooking(id);
  //   // Refresh all data

  //   reload();
  // }

  // async function handleDelete(id: number) {
  //   if (!confirm("Are you sure you want to delete this booking?")) return;

  //   logger.log("Deleting booking with ID:", id);
  //   await deleteBooking(id);
  //   // Refresh all data
  //   reload();
  // }

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    // setCurrentPage(1);
  };

  const columns: Column<JoinedBooking>[] = [
    { key: "id", label: "Booking ID" },
    { key: "userId", label: "User ID", hidden: true },
    { key: "facilityId", label: "Facility ID", hidden: true },
    { key: "phoneNumber", label: "Phone Number" },
    { key: "facilityName", label: "Facility Name" },
    { key: "userName", label: "Booker Name" },
    {
      key: "bookingDate",
      label: "Booking Date",
      render: (v) => formatDate(v as string),
    },
    {
      key: "startTime",
      label: "Start Time",
      render: (v) => formatTime(v as string),
    },
    {
      key: "endTime",
      label: "End Time",
      render: (v) => formatTime(v as string),
    },
    {
      key: "status",
      label: "Status",
      render: (v) => (
        <div className="flex items-center justify-center">
          <Badge variant={getStatusBadgeVariant(v as BookingStatus)}>
            {(v as string).charAt(0).toUpperCase() + (v as string).slice(1)}
          </Badge>
        </div>
      ),
    },
    {
      key: "totalPrice",
      label: "Total Price",
      render: (v) => formatPrice(v as number),
    },
    {
      key: "createdAt",
      label: "Created",
      render: (v) => formatDateTime(v as string),
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <FilterPanel>
        <Select
          value={filters.phoneNumber}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, phoneNumber: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Phone Number" />
          </SelectTrigger>
          <SelectContent>
            {[...new Set(joinedBookings.map((b) => b.phoneNumber))].map(
              (phone) => (
                <SelectItem key={phone} value={phone || ""}>
                  {phone || "-"}
                </SelectItem>
              ),
            )}
          </SelectContent>
        </Select>

        <Select
          value={filters.facilityName}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, facilityName: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Facility Name" />
          </SelectTrigger>
          <SelectContent>
            {[...new Set(joinedBookings.map((b) => b.facilityName))].map(
              (name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ),
            )}
          </SelectContent>
        </Select>

        <Select
          value={filters.userName}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, userName: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Booker Name" />
          </SelectTrigger>
          <SelectContent>
            {[...new Set(joinedBookings.map((b) => b.userName))].map((name) => (
              <SelectItem key={name} value={name || ""}>
                {name || "-"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.status}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, status: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, startDate: e.target.value }))
            }
            className="w-[150px]"
          />

          <span className="text-muted-foreground text-sm">to</span>

          <Input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, endDate: e.target.value }))
            }
            className="w-[150px]"
          />
        </div>

        <Button
          variant="outline"
          size="sm"
          className="border-red-500 text-red-600 hover:bg-[#ED1C24] hover:text-white hover:border-red-600 cursor-pointer"
          onClick={() => {
            setFilters({
              facilityName: "",
              userName: "",
              phoneNumber: "",
              status: "",
              startDate: "",
              endDate: "",
              search: "",
            });
          }}
        >
          Reset
        </Button>

        <div className="flex rounded-md transition-colors ring-1 ring-border ml-auto">
          <Input
            value={filters.search}
            ref={searchRef}
            placeholder="Search bookings..."
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-r-none cursor-pointer"
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          <Button
            variant="outline"
            className="border-0 border-l rounded-l-none cursor-pointer"
            onClick={() => handleSearchChange(searchRef.current?.value || "")}
          >
            Search
          </Button>
        </div>
      </FilterPanel>

      <DataTable
        data={filteredBookings}
        columns={columns}
        filters={filters}
        sorting={{ sortCol: "status", sortDir: "desc" }}
        emptyMessage="No bookings found"
        actions={(booking) => (
          <>
            <Button
              variant="default"
              size="sm"
              onClick={() => router.push(`/dashboard/bookings/${booking.id}`)}
            >
              View
            </Button>

            <Button
              variant="destructive"
              size="sm"
              className="bg-[#ED1C24] cursor-pointer"
              onClick={() => openAction(booking.id, "delete")}
            >
              Delete
            </Button>
            <>
              <Button
                variant="outline"
                size="sm"
                className={`text-amber-600 border-amber-300 hover:bg-amber-50 ${
                  booking.status !== "pending" ? "invisible" : ""
                }`}
                onClick={() => openAction(booking.id, "cancel")}
              >
                Cancel
              </Button>

              <Button
                size="sm"
                className={`bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer ${
                  booking.status !== "pending" ? "invisible" : ""
                }`}
                onClick={() => openAction(booking.id, "confirm")}
              >
                Confirm
              </Button>
            </>
          </>
        )}
      />
      <BookingActionDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        action={actionType}
        onConfirm={handleAction}
      />
    </>
  );
}
