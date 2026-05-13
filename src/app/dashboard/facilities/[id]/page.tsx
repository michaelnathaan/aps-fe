"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getFacilityById } from "@/lib/api/facilities";
import type { Facility } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, DollarSign, Pencil } from "lucide-react";
import { formatPrice, formatTime } from "@/lib/utils/format";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardFacilitiesDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [facility, setFacility] = useState<Facility | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchFacility = async () => {
      try {
        setLoading(true);
        const data = await getFacilityById(Number(id));
        setFacility(data);
      } catch (err) {
        setError("Failed to load facility.");
      } finally {
        setLoading(false);
      }
    };
    fetchFacility();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (error || !facility) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">
          {error ?? "Facility not found."}
        </p>
        <Button variant="outline" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/80 backdrop-blur py-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">{facility.name}</h1>
          <Badge variant={facility.isActive ? "default" : "secondary"}>
            {facility.isActive ? "Active" : "Inactive"}
          </Badge>
        </div>
        <Button onClick={() => router.push(`/dashboard/facilities/${id}/edit`)}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit
        </Button>
      </div>

      {/* Image */}
      {/* {facility.imagePath && (
        <div className="overflow-hidden rounded-lg border">
          <img
            crossOrigin="anonymous"
            src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${facility.imagePath}`}
            alt={facility.name}
            className="h-64 w-full object-contain"
          />
        </div>
      )} */}

      {/* Details */}
      {/* <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Price per Hour</p>
          <div className="mt-1 flex items-center gap-1">
            <p className="text-xl font-semibold">
              {formatPrice(facility.pricePerHour)}
            </p>
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Open Time</p>
          <div className="mt-1 flex items-center gap-1">
            <Clock className="h-4 w-4 text-primary" />
            <p className="text-xl font-semibold">
              {formatTime(facility.openTime)}
            </p>
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Close Time</p>
          <div className="mt-1 flex items-center gap-1">
            <Clock className="h-4 w-4 text-primary" />
            <p className="text-xl font-semibold">
              {formatTime(facility.closeTime)}
            </p>
          </div>
        </div>
      </div> */}

      {/* Description */}
      {/* {facility.description && (
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground mb-2">Description</p>
          <p className="text-sm leading-relaxed">{facility.description}</p>
        </div>
      )} */}

      {/* Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="py-5 gap-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Price per Hour
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold">
              {formatPrice(facility.pricePerHour)}
            </p>
          </CardContent>
        </Card>

        <Card className="py-5 gap-3">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <p className="text-xl font-semibold">
                {formatTime(facility.openTime)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="py-5  gap-3">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Close Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <p className="text-xl font-semibold">
                {formatTime(facility.closeTime)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {facility.description && (
        <Card className="py-5 gap-1">
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {facility.description}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
