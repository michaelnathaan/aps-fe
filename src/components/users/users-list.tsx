"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { DataTable, Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { deleteUser } from "@/lib/api/users";
import { User, ListParams } from "@/lib/types";
import { cleanParams, formatDateTime, formatRole } from "@/lib/utils/format";
import { useRouter, useSearchParams } from "next/navigation";
import { useUsers } from "../providers/users-provider";
import { FilterPanel } from "../ui/filter-panel";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Verified } from "lucide-react";
import { logger } from "@/lib/utils/logger";
import { useAuth } from "@/lib/auth/jwt-auth-provider";

export default function UsersList() {
  const router = useRouter();
  const params = useSearchParams();
  const { user: authUser } = useAuth();
  const { users, reload, loading } = useUsers();
  const searchRef = useRef<HTMLInputElement>(null);
  const [filters, setFilters] = useState({
    role: "",
    verifiedTenant: "",
    search: "",
  });

  useEffect(() => {
    if (params) {
      const role = params.get("role") ?? "";
      const verifiedTenant = params.get("verifiedTenant") ?? "";

      if (role) setFilters((prev) => ({ ...prev, role }));
      if (verifiedTenant) setFilters((prev) => ({ ...prev, verifiedTenant }));
    }
    reload();
  }, []);

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    await deleteUser(id);
    reload();
  }

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    // setCurrentPage(1);
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          u.fullName.toLowerCase().includes(q) ||
          u.phoneNumber.toLowerCase().includes(q) ||
          u.role.toLowerCase().includes(q) ||
          (u.unitNumber ? u.unitNumber.toString().toLowerCase() : "").includes(
            q,
          );
        if (!match) return false;
      }
      if (filters.role && u.role !== filters.role) return false;
      if (filters.verifiedTenant) {
        const isVerified = filters.verifiedTenant === "Yes" ? true : false;
        if (u.isVerifiedTenant !== isVerified) return false;
      }

      logger.log({
        filters,
      });
      return true;
    });
  }, [users, filters]);

  const columns: Column<User>[] = [
    {
      id: "index",
      key: "userId",
      label: "No",
      render: (_, __, index) => index + 1,
    },
    { key: "fullName", label: "User Name" },
    { key: "phoneNumber", label: "Phone Number" },
    { key: "role", label: "Role", render: (v) => formatRole(v as string) },
    {
      key: "isVerifiedTenant",
      label: "Verified Tenant",
      render: (v) => (v ? "Yes" : "No"),
    },
    { key: "unitNumber", label: "Unit", render: (v) => (v ? String(v) : "-") },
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

  // logger.log("Users:", users);

  return (
    <>
      <FilterPanel>
        <Select
          value={filters.role}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, role: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            {[...new Set(users.map((u) => u.role))].map((role) => (
              <SelectItem key={role} value={role}>
                {formatRole(role)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filters.verifiedTenant}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, verifiedTenant: value }))
          }
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Verified Tenant" />
          </SelectTrigger>
          <SelectContent>
            {[
              ...new Set(users.map((u) => (u.isVerifiedTenant ? "Yes" : "No"))),
            ].map((isVerifiedTenant) => (
              <SelectItem
                key={isVerifiedTenant}
                value={isVerifiedTenant.toString()}
              >
                {isVerifiedTenant}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="sm"
          className="border-red-500 text-red-600 hover:bg-[#ED1C24] hover:text-white hover:border-red-600 cursor-pointer"
          onClick={() =>
            setFilters({
              role: "",
              verifiedTenant: "",
              search: "",
            })
          }
        >
          Reset
        </Button>

        <div className="flex rounded-md transition-colors ring-1 ring-border ml-auto">
          <Input
            value={filters.search}
            ref={searchRef}
            placeholder="Search users..."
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
        data={filteredUsers}
        columns={columns}
        emptyMessage="No users found"
        actions={(user) => (
          <>
            <Button
              className="cursor-pointer"
              variant="default"
              size="sm"
              onClick={() => router.push(`/dashboard/users/${user.id}`)}
            >
              View
            </Button>
            {authUser?.role === "super_admin" && (
              <>
                <Button
                  className="cursor-pointer"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    router.push(`/dashboard/users/${user.id}/edit`)
                  }
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="bg-[#ED1C24] cursor-pointer"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </Button>
              </>
            )}
          </>
        )}
      />
    </>
  );
}
