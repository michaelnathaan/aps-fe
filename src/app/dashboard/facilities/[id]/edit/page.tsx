"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getFacilityById, updateFacility } from "@/lib/api/facilities";
import FacilitiesForm from "@/components/facilities/facilities-form";
import type { Facility, FacilityFormData } from "@/lib/types";

export default function FacilityEditPage() {
  const router = useRouter();
  const { id } = useParams();
  const [facility, setFacility] = useState<Facility | null>(null);
  // const [removeImage, setRemoveImage] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        const data = await getFacilityById(Number(id));
        setFacility(data);
      } catch {
        setSubmitError("Failed to load facility.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  async function handleSubmit(form: FacilityFormData) {
    // if (removeImage) {
    //   form.append("removeImage", "true");
    // }
    await updateFacility(Number(id), form);
    router.push(`/dashboard/facilities`);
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
      <h1 className="text-2xl font-bold mb-4">Edit Facility</h1>
      {submitError && (
        <p className="mb-4 text-sm text-destructive">{submitError}</p>
      )}
      <FacilitiesForm
        initialData={facility || undefined}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
        isEdit
        // onImageRemove={() => setRemoveImage(true)}
      />
    </div>
  );
}
