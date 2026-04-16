"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { DataTable, Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { deleteFacility, getFacilities } from "@/lib/api/facilities";
import { Facility } from "@/lib/types";
import { formatDateTime, formatPrice, formatTime } from "@/lib/utils/format";
import { useSearchParams, useRouter } from "next/navigation";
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

export default function FacilitiesList() {
  const router = useRouter();
  const params = useSearchParams();
  const { facilities, reload, loading } = useFacilities();
  const searchRef = useRef<HTMLInputElement>(null);

  const [filters, setFilters] = useState({
    status: "",
    search: "",
  });

  useEffect(() => {
    if (params) {
      const status = params.get("status") ?? "";
      const search = params.get("search") ?? "";

      if (status) setFilters((prev) => ({ ...prev, status }));
      if (search) setFilters((prev) => ({ ...prev, search }));
    }
    reload();
  }, []);

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this facility?")) return;
    await deleteFacility(id);

    reload();
  }

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    // setCurrentPage(1);
  };

  const filteredFacilities = useMemo(() => {
    return facilities.filter((f) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          f.id.toString().includes(q) ||
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.pricePerHour.toString().includes(q) ||
          f.openTime.toLowerCase().includes(q) ||
          f.closeTime.toLowerCase().includes(q) ||
          (f.isActive ? "active" : "inactive").includes(q);
        if (!match) {
          return false;
        }
      }
      if (filters.status) {
        if (filters.status === "active" && !f.isActive) {
          return false;
        }
        if (filters.status === "inactive" && f.isActive) {
          return false;
        }
      }
      return true;
    });
  }, [facilities, filters]);

  const columns: Column<Facility>[] = [
    {
      id: "index",
      key: "name",
      label: "No",
      render: (_, __, index) => index + 1,
    },
    { key: "name", label: "Name" },
    {
      key: "description",
      label: "Description",
      className: "max-w-48 truncate",
    },
    {
      key: "pricePerHour",
      label: "Price/Hour",
      render: (v) => formatPrice(v as number),
    },
    {
      key: "openTime",
      label: "Open",
      render: (v) => formatTime(v as string),
    },
    {
      key: "closeTime",
      label: "Close",
      render: (v) => formatTime(v as string),
    },
    {
      key: "isActive",
      label: "Status",
      render: (v) => (v ? "Active" : "Inactive"),
    },
    {
      key: "createdAt",
      label: "Created At",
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
          value={filters.status}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, status: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {[
              ...new Set(
                facilities.map((f) => (f.isActive ? "Active" : "Inactive")),
              ),
            ].map((status) => (
              <SelectItem key={status} value={status.toLowerCase()}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          className="border-red-500 text-red-600 hover:bg-[#ED1C24] hover:text-white hover:border-red-600 cursor-pointer"
          onClick={() => {
            setFilters((prev) => ({
              ...prev,
              status: "",
            }));
          }}
        >
          Reset
        </Button>

        <div className="flex rounded-md transition-colors ring-1 ring-border ml-auto">
          <Input
            value={filters.search}
            ref={searchRef}
            placeholder="Search bookings..."
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-r-none"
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
        data={filteredFacilities}
        columns={columns}
        emptyMessage="No facilities found"
        actions={(facility) => (
          <>
            <Button
              className="cursor-pointer"
              variant="default"
              size="sm"
              onClick={() =>
                router.push(`/dashboard/facilities/${facility.id}`)
              }
            >
              View
            </Button>
            <Button
              className="cursor-pointer"
              variant="outline"
              size="sm"
              onClick={() =>
                router.push(`/dashboard/facilities/${facility.id}/edit`)
              }
            >
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="bg-[#ED1C24] cursor-pointer"
              onClick={() => handleDelete(facility.id)}
            >
              Delete
            </Button>
          </>
        )}
      />
    </>
  );
}
