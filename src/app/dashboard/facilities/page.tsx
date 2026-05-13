"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import FacilitiesList from "../../../components/facilities/facilities-list";

export default function DashboardFacilitiesPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-0">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold">Facilities</h2>
          <div className="">Manage facilities</div>
        </div>
        <Button
          variant="default"
          className="border-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
          asChild
        >
          <Link href="/dashboard/facilities/create" className="rounded-sm">Add Facility</Link>
        </Button>
      </div>
      <FacilitiesList />
    </div>
  );
}
