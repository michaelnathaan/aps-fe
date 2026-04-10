import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFacilities } from "@/lib/api/facilities";

export default async function FacilitiesPage() {
  const response = await getFacilities();
  const facilities = response || [];

  return (
    <div className="flex flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Facilities</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {facilities.map((facility) => (
          <Card key={facility.id} className="w-full pt-0 overflow-hidden">
            <div className="aspect-video w-full overflow-hidden rounded-t-xl">
              <img
                crossOrigin="anonymous"
                src={
                  (facility.imagePath as string | null)
                    ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${facility.imagePath}`
                    : `https://placehold.co/400x200?text=${facility.name}`
                }
                alt={facility.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>{facility.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {facility.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
