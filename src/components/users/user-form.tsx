"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, UserFormData, UserRole } from "@/lib/types";
import { useUser } from "../providers/user-provider";

interface UserFormProps {
  initialData?: User;
  onSubmit: (data: UserFormData) => Promise<void>;
  submitLabel?: string;
}

export default function UserForm({
  initialData,
  onSubmit,
  submitLabel = "Save",
}: UserFormProps) {
  const router = useRouter();
  const { user } = useUser();
  const [isVerifiedTenant, setIsVerifiedTenant] = useState(
    initialData?.isVerifiedTenant ?? false,
  );
  const [role, setRole] = useState<UserRole>(
    (initialData?.role as UserRole) ?? "guest",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(form: FormData): {
    errors: Record<string, string>;
    data?: UserFormData;
  } {
    const errs: Record<string, string> = {};

    const fullName = (form.get("fullName") || "").toString().trim();
    const phoneNumber = (form.get("phoneNumber") || "").toString().trim();
    const unitNumber =
      (form.get("unitNumber") || "").toString().trim() || undefined;

    if (!fullName) errs.fullName = "Full name is required";
    if (!phoneNumber) errs.phoneNumber = "Phone number is required";
    if (isVerifiedTenant && !unitNumber)
      errs.unitNumber = "Unit number is required for verified tenants";

    if (Object.keys(errs).length) return { errors: errs };

    const data: UserFormData = {
      fullName,
      phoneNumber,
      unitNumber,
      role,
      isVerifiedTenant,
    };

    return {
      errors: {},
      data,
    };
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

      await onSubmit(data!);
    } catch (err: any) {
      if (err?.status === 409) {
        setErrors({ phoneNumber: "Phone number already registered" });
      } else {
        setSubmitError("Failed to save user. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6 pt-6">
          <div className="space-y-1">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              name="fullName"
              defaultValue={initialData?.fullName}
              placeholder="e.g. John Doe"
            />
            {errors.fullName && (
              <p className="text-sm text-destructive">{errors.fullName}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              defaultValue={initialData?.phoneNumber}
              placeholder="+628123456789"
            />
            {errors.phoneNumber && (
              <p className="text-sm text-destructive">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label>Role</Label>
            <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="guest">Guest</SelectItem>
                <SelectItem value="tenant">Tenant</SelectItem>
                {user?.role === "super_admin"? (
              <>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="super_admin">Super Admin</SelectItem>
              </>
            ) : null}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <Switch
              id="isVerifiedTenant"
              checked={isVerifiedTenant}
              onCheckedChange={setIsVerifiedTenant}
            />
            <Label htmlFor="isVerifiedTenant">Verified Tenant</Label>
          </div>

          {isVerifiedTenant && (
            <div className="space-y-1">
              <Label htmlFor="unitNumber">Unit Number</Label>
              <Input
                id="unitNumber"
                name="unitNumber"
                defaultValue={initialData?.unitNumber ?? ""}
                placeholder="e.g. A101"
              />
              {errors.unitNumber && (
                <p className="text-sm text-destructive">{errors.unitNumber}</p>
              )}
            </div>
          )}

          {submitError && (
            <p className="text-sm text-destructive">{submitError}</p>
          )}

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : submitLabel}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
