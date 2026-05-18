"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { FacilityFormData } from "@/lib/types";
import { logger } from "@/lib/utils/logger";

interface FacilityFormProps {
  initialData?: {
    id?: number;
    name?: string;
    description?: string;
    pricePerHour?: number;
    openTime?: string;
    closeTime?: string;
    isActive?: boolean;
    imagePath?: string;
  };
  onSubmit: (data: FormData) => Promise<void>;
  submitLabel?: string;
  isEdit?: boolean;
  onImageRemove?: () => void;
}

export default function FacilitiesForm({
  initialData,
  onSubmit,
  submitLabel = "Save",
  isEdit = false,
  onImageRemove,
}: FacilityFormProps) {
  const router = useRouter();
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialData) return;
    logger.log("Initializing form with data:", initialData);
    setImageFile(null);
    setImagePreview(`${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/facilities/${initialData.id}.webp`);
    setIsActive(initialData.isActive ?? true);
  }, [initialData]);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }

  function validate(form: FormData): {
    errors: Record<string, string>;
    data?: FacilityFormData;
  } {
    const errs: Record<string, string> = {};

    const name = (form.get("name") || "").toString().trim();
    const description =
      (form.get("description") || "").toString().trim() || null;
    const priceRaw = form.get("pricePerHour")?.toString() || "";
    const pricePerHour = Number(priceRaw);
    const openTime = (form.get("openTime") || "").toString();
    const closeTime = (form.get("closeTime") || "").toString();
    // const isActiveRaw = form.get("isActive")?.toString() || "true";
    // const isActive = isActiveRaw === "true";

    // Name
    if (!name) errs.name = "Name is required";

    // Price
    if (!priceRaw) {
      errs.pricePerHour = "Price is required";
    } else if (isNaN(pricePerHour) || pricePerHour < 0) {
      errs.pricePerHour = "Price must be a non-negative number";
    }

    // Open/Close time
    if (!openTime) errs.openTime = "Open time is required";
    if (!closeTime) errs.closeTime = "Close time is required";

    if (openTime && closeTime && openTime >= closeTime) {
      errs.closeTime = "Close time must be after open time";
    }

    if (Object.keys(errs).length > 0) {
      return { errors: errs };
    }

    const data: FacilityFormData = {
      name,
      description,
      pricePerHour,
      openTime,
      closeTime,
      isActive,
    };

    return { errors: errs, data };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { errors, data } = validate(form);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError(null);

      if (imageFile) {
        form.set("image", imageFile);
      }

      form.set("isActive", isActive.toString());

      logger.log("Submitting payload:", data);
      const response = await onSubmit(form); // now properly typed
      logger.log("Submission successful:", response);
    } catch (err: any) {
      if (err.status === 409) {
        setErrors({ name: "Facility name already exists" });
      } else {
        setSubmitError("Failed to save facility. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6 pt-6">
          {/* Name */}
          <div className="space-y-1 flex flex-col gap-1">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              defaultValue={initialData?.name}
              placeholder="e.g. Ballroom"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          {/* Image Upload */}
          <div className="relative space-y-1 flex flex-col gap-1">
            <Label htmlFor="name">Name</Label>
            <label
              htmlFor="image"
              className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 cursor-pointer hover:border-primary transition-colors overflow-hidden h-48"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-contain"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="text-center text-muted-foreground p-6">
                  <p className="text-sm">Click to upload image</p>
                  <p className="text-xs">PNG, JPG up to 5MB</p>
                </div>
              )}
            </label>
            {imagePreview && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setImagePreview(null);
                  onImageRemove?.();
                  // reset file input
                  const input = document.getElementById(
                    "image",
                  ) as HTMLInputElement;
                  if (input) input.value = "";
                }}
                className="absolute top-7 right-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors rounded p-1 w-6 h-6 flex items-center justify-center"
              >
                ✕
              </button>
            )}
          </div>
          <input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          {/* Description */}
          <div className="space-y-1 flex flex-col gap-1">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={initialData?.description}
              placeholder="Describe the facility..."
              rows={4}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description}</p>
            )}
          </div>

          {/* Price */}
          <div className="space-y-1 flex flex-col gap-1">
            <Label htmlFor="pricePerHour">Price per Hour (Rp)</Label>
            <Input
              id="pricePerHour"
              name="pricePerHour"
              type="number"
              min={0}
              defaultValue={initialData?.pricePerHour}
              placeholder="e.g. 50000"
            />
            {errors.pricePerHour && (
              <p className="text-sm text-destructive">{errors.pricePerHour}</p>
            )}
          </div>

          {/* Open & Close Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 flex flex-col gap-1">
              <Label htmlFor="openTime">Open Time</Label>
              <Input
                id="openTime"
                name="openTime"
                type="time"
                defaultValue={initialData?.openTime || "06:00"}
              />
              {errors.openTime && (
                <p className="text-sm text-destructive">{errors.openTime}</p>
              )}
            </div>
            <div className="space-y-1 flex flex-col gap-1">
              <Label htmlFor="closeTime">Close Time</Label>
              <Input
                id="closeTime"
                name="closeTime"
                type="time"
                defaultValue={initialData?.closeTime || "23:59"}
              />
              {errors.closeTime && (
                <p className="text-sm text-destructive">{errors.closeTime}</p>
              )}
            </div>
          </div>

          {/* Is Active */}
          <div className="flex items-center gap-3">
            <Switch
              id="isActive"
              checked={isActive}
              onCheckedChange={setIsActive}
            />
            <Label htmlFor="isActive">Active</Label>
          </div>

          {submitError && (
            <p className="text-sm text-destructive">{submitError}</p>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button
              className="cursor-pointer"
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button
              className="cursor-pointer"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : submitLabel}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
