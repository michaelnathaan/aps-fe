"use client";
import { useRouter } from "next/navigation";
import UserForm from "@/components/users/user-form";
import { createUser } from "@/lib/api/users";

export default function UserCreatePage() {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold mb-4">Create User</h1>
      <UserForm
        submitLabel="Create User"
        onSubmit={async (data) => {
          await createUser(data as any);
          router.push("/dashboard/users");
        }}
      />
    </div>
  );
}