"use client";
import { useFacilities } from "@/components/providers/facilities-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFacilities } from "@/lib/api/facilities";
import { formatTime } from "@/lib/utils/format";
import { useRouter } from "next/navigation";

export default function FacilitiesPage() {
  const router = useRouter();
  const { facilities, loading } = useFacilities();

  // useEffect(() => {
  //   const load = async () => {
  //     const response = await getFacilities();
  //     setFacilities(response || []);
  //   };

  //   load();
  // }, []);

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Facilities</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {facilities.map((facility) => (
          <Card
            key={facility.id}
            className="w-full pt-0 overflow-hidden cursor-pointer hover:shadow-md transition"
            onClick={() => router.push(`/facilities/${facility.id}`)}
          >
            <div className="aspect-video w-full overflow-hidden">
              <img
                crossOrigin="anonymous"
                src={
                  facility.imagePath
                    ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${facility.imagePath}`
                    : `https://placehold.co/400x200?text=${facility.name}`
                }
                alt={facility.name}
                className="w-full h-full object-cover"
              />
            </div>

            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{facility.name}</CardTitle>
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {formatTime(facility.openTime)} -{" "}
                  {formatTime(facility.closeTime)}
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {facility.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
