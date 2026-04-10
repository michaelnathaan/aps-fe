"use client";

import { useRouter } from "next/navigation";
import { createFacility } from "@/lib/api/facilities";
import FacilitiesForm from "@/components/facilities/facilities-form";
import { FacilityFormData } from "@/lib/types";

export default function FacilityCreatePage() {
  const router = useRouter();

  async function handleSubmit(form: FacilityFormData) {
    await createFacility(form);
    router.push("/dashboard/facilities");
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold mb-4">Create Facility</h1>
      <FacilitiesForm onSubmit={handleSubmit} submitLabel="Create Facility" />
    </div>
  );
}
