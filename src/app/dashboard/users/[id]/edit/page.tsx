"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import UserForm from "@/components/users/user-form";
import { getUserById, updateUser } from "@/lib/api/users";
import { User } from "@/lib/types";

export default function UserEditPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getUserById(Number(id))
      .then(setUser)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex min-h-[400px] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  );

  if (!user) return <p className="p-6 text-muted-foreground">User not found.</p>;

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold mb-4">Edit User</h1>
      <UserForm
        initialData={user}
        submitLabel="Save Changes"
        onSubmit={async (data) => {
          await updateUser(Number(id), data);
          router.push(`/dashboard/users/${id}`);
        }}
      />
    </div>
  );
}