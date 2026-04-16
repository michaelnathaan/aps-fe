"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock } from "lucide-react";
import { getFacilityById } from "@/lib/api/facilities";
import { formatPrice, formatTime } from "@/lib/utils/format";

export default function FacilityDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [facility, setFacility] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const res = await getFacilityById(Number(id));
      setFacility(res);
      setLoading(false);
    };

    load();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!facility) return <div className="p-6">Facility not found</div>;

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>

          <h1 className="text-2xl font-bold">{facility.name}</h1>
        </div>

        <Button
          onClick={() =>
            router.push(`/bookings/create?facilityId=${facility.id}`)
          }
        >
          Book Now
        </Button>
      </div>

      {/* Image */}
      <div className="w-full overflow-hidden rounded-xl">
        <img
          crossOrigin="anonymous"
          src={
            facility.imagePath
              ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${facility.imagePath}`
              : `https://placehold.co/800x400?text=${facility.name}`
          }
          alt={facility.name}
          className="w-full h-[300px] object-cover"
        />
      </div>

      {/* Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

        <Card className="py-5 gap-3">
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

        <Card className="py-5 gap-3">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">
              {facility.isActive ? "Available" : "Unavailable"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex w-full gap-3">
        <Card className="flex-1 py-5 gap-3">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Price per hour
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">
              {formatPrice(facility.pricePerHour)}
            </p>
          </CardContent>
        </Card>

        {/* Description */}
        <Card className="flex-1 py-5 gap-3">
          <CardContent>
            <p className="text-sm text-muted-foreground mb-2">Description</p>
            <p>{facility.description || "-"}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
