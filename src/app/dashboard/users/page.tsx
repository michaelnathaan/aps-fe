"use client";
import UsersList from "@/components/users/users-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function UsersPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-0">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold">Users</h2>
          <div className="">Manage users</div>
        </div>
        <Button
          variant="default"
          className="border-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
          asChild
        >
          <Link href="/dashboard/users/create" className="rounded-sm">Add User</Link>
        </Button>
      </div>
      <UsersList />
    </div>
  );
}
