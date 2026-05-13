"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getUserById } from "@/lib/api/users";
import { User } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Pencil } from "lucide-react";
import { formatDateTime } from "@/lib/utils/format";
import { useUsers } from "@/components/providers/users-provider";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/lib/auth/jwt-auth-provider";

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user: authUser } = useAuth();
  const { users, reload } = useUsers();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const found = users.find((u) => u.userId === Number(id));
    if (found) {
      setUser(found);
      setLoading(false);
      return;
    } else {
      getUserById(Number(id))
        .then(setUser)
        .finally(() => setLoading(false));
    }
  }, [id, users]);

  if (loading)
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );

  if (!user)
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">User not found.</p>
        <Button variant="outline" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">{user.fullName}</h1>
          <Badge variant={user.isVerifiedTenant ? "default" : "secondary"}>
            {user.isVerifiedTenant ? "Verified Tenant" : "Not Verified"}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() =>
              router.push(
                `/dashboard/bookings?bookerName=${encodeURIComponent(user.fullName)}`,
              )
            }
          >
            View Bookings
          </Button>
          {authUser?.role === "super_admin" && (
            <Button onClick={() => router.push(`/dashboard/users/${id}/edit`)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="rounded-lg border py-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Phone Number</p>
            <p className="mt-1 text-lg font-semibold">{user.phoneNumber}</p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border py-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Role</p>
            <p className="mt-1 text-lg font-semibold capitalize">{user.role}</p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border py-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Unit Number</p>
            <p className="mt-1 text-lg font-semibold">
              {user.unitNumber ?? "-"}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border py-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Created At</p>
            <p className="mt-1 text-lg font-semibold">
              {formatDateTime(user.createdAt!)}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border py-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Updated At</p>
            <p className="mt-1 text-lg font-semibold">
              {formatDateTime(user.updatedAt!)}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
