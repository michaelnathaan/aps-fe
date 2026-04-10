"use client";

import { DollarSign, TrendingUp, Users, type LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useUsers } from "@/components/providers/users-provider";
import { useBookings } from "@/components/providers/bookings-provider";
import { useFacilities } from "@/components/providers/facilities-provider";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { MiniStat } from "@/components/ui/ministat";
import { formatTimeAgo } from "@/lib/utils/format";
import { Activity } from "@/lib/types";

// Dummy data
// const dummyStats = [
//   {
//     title: "Total Users",
//     value: "12,345",
//     change: "+12%",
//     changeType: "positive" as const,
//     icon: Users,
//     description: "from last month",
//   },
//   {
//     title: "Active Sessions",
//     value: "1,234",
//     change: "+5%",
//     changeType: "positive" as const,
//     icon: Activity,
//     description: "currently online",
//   },
//   {
//     title: "Revenue",
//     value: "Rp 45.6M",
//     change: "+18%",
//     changeType: "positive" as const,
//     icon: DollarSign,
//     description: "from last month",
//   },
//   {
//     title: "Growth",
//     value: "23%",
//     change: "+2%",
//     changeType: "positive" as const,
//     icon: TrendingUp,
//     description: "year over year",
//   },
// ];

const recentActivity = [
  {
    id: 1,
    user: "John Doe",
    action: "Created new account",
    time: "2 minutes ago",
    type: "create" as const,
  },
  {
    id: 2,
    user: "Jane Smith",
    action: "Updated profile",
    time: "15 minutes ago",
    type: "update" as const,
  },
  {
    id: 3,
    user: "Bob Wilson",
    action: "Made a purchase",
    time: "1 hour ago",
    type: "purchase" as const,
  },
  {
    id: 4,
    user: "Alice Brown",
    action: "Charged vehicle",
    time: "2 hours ago",
    type: "create" as const,
  },
  {
    id: 5,
    user: "Charlie Davis",
    action: "Updated payment method",
    time: "3 hours ago",
    type: "update" as const,
  },
  {
    id: 6,
    user: "Eva Martinez",
    action: "Deleted old session",
    time: "5 hours ago",
    type: "delete" as const,
  },
];

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon?: LucideIcon;
  description?: string;
  compact?: boolean;
}

function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  description,
}: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && (
          <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">
          <span
            className={cn(
              "font-medium",
              changeType === "positive" && "text-success",
              changeType === "negative" && "text-destructive",
            )}
          >
            {change}
          </span>{" "}
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function ActivityTypeIndicator({
  type,
}: {
  type: "create" | "update" | "delete" | "purchase";
}) {
  return (
    <span
      className={cn(
        "inline-block h-2 w-2 rounded-full",
        type === "create" && "bg-success",
        type === "update" && "bg-info",
        type === "delete" && "bg-destructive",
        type === "purchase" && "bg-warning",
      )}
      aria-hidden="true"
    />
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { users } = useUsers();
  const { facilities } = useFacilities();
  const { bookings } = useBookings();

  
  const activities: Activity[] = useMemo(() => {
    const bookingActivity = bookings.map((b) => ({
      id: b.id.toString(),
      user: users.find((u) => u.id === b.userId)?.fullName || "Unknown User",
      action: `Booking ${b.status}`,
      time: formatTimeAgo(b.updatedAt),
      timestamp: new Date(b.updatedAt),
      href: "/dashboard/bookings/" + b.id,
      type: "update" as const,
    }));

    const userActivity = users.map((u) => ({
      id: u.id.toString(),
      user: u.fullName,
      action: "User updated profile",
      time: formatTimeAgo(u.updatedAt ?? 0),
      timestamp: new Date(u.updatedAt ?? 0),
      href: "/dashboard/users/" + u.id,
      type: "update" as const,
    }));

    const facilityActivity = facilities.map((f) => ({
      id: f.id.toString(),
      user: "System",
      action: "Facility updated",
      time: formatTimeAgo(f.updatedAt),
      timestamp: new Date(f.updatedAt),
      href: "/dashboard/facilities/" + f.id,
      type: "update" as const,
    }));

    return [...bookingActivity, ...userActivity, ...facilityActivity]
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 5);
  }, [bookings, users, facilities]);

  const stats = useMemo(() => {
    const tenants = users.filter((u) => u.role === "tenant").length;
    const admins = users.filter((u) => u.role === "admin").length;
    const guests = users.filter((u) => u.role === "guest").length;

    const totalFacilities = facilities.length;
    const activeFacilities = facilities.filter((f) => f.isActive).length;
    const inactiveFacilities = facilities.filter((f) => !f.isActive).length;

    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const cancelled = bookings.filter((b) => b.status === "cancelled").length;

    const today = new Date().toISOString().split("T")[0];
    const todayBookings = bookings.filter((b) =>
      b.bookingDate?.startsWith(today),
    ).length;
    const todayPendingBookings = bookings.filter(
      (b) => b.bookingDate?.startsWith(today) && b.status === "pending",
    ).length;
    const todayConfirmedBookings = bookings.filter(
      (b) => b.bookingDate?.startsWith(today) && b.status === "confirmed",
    ).length;
    const todayCancelledBookings = bookings.filter(
      (b) => b.bookingDate?.startsWith(today) && b.status === "cancelled",
    ).length;

    return {
      tenants,
      admins,
      guests,
      totalFacilities,
      activeFacilities,
      inactiveFacilities,
      pending,
      confirmed,
      cancelled,
      todayBookings,
      todayPendingBookings,
      todayConfirmedBookings,
      todayCancelledBookings,
    };
  }, [users, facilities, bookings]);

  //   const statCards = [
  //     { title: "Tenants", value: stats.tenants },
  //     { title: "Admins", value: stats.admins },
  //     { title: "Guests", value: stats.guests },
  //     { title: "Facilities", value: stats.totalFacilities },
  //     { title: "Pending", value: stats.pending },
  //     { title: "Confirmed", value: stats.confirmed },
  //     { title: "Cancelled", value: stats.cancelled },
  //     { title: "Today", value: stats.todayBookings },
  //   ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your admin panel.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))} */}

        {/* {statCards.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))} */}

        {/* Users */}
        <Card
          className="overflow-hidden gap-4 py-0 pb-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all hover:bg-muted/50"
          onClick={() => router.push("/dashboard/users")}
        >
          <div className="h-1 bg-blue-500" />
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Users</CardTitle>
              <span className="text-xl font-semibold">
                {stats.tenants + stats.admins + stats.guests}
              </span>
            </div>
          </CardHeader>
          <CardContent className="grid gap-2">
            <MiniStat
              status="users"
              label="Tenants"
              value={stats.tenants}
              href="/dashboard/users?role=tenant"
            />
            <MiniStat
              status="users"
              label="Guests"
              value={stats.guests}
              href="/dashboard/users?role=guest"
            />
            <MiniStat
              status="users"
              label="Admins"
              value={stats.admins}
              href="/dashboard/users?role=admin"
            />
          </CardContent>
        </Card>

        {/* Facilities */}
        <Card
          className="overflow-hidden gap-4 py-0 pb-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all hover:bg-muted/50"
          onClick={() => router.push("/dashboard/facilities")}
        >
          <div className="h-1 bg-emerald-500" />
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">
                Facilities
              </CardTitle>
              <span className="text-xl font-semibold">
                {stats.totalFacilities}
              </span>
            </div>
          </CardHeader>
          <CardContent className="grid gap-2">
            <MiniStat
              status="confirmed"
              label="Active"
              value={stats.activeFacilities}
              href="/dashboard/facilities?status=active"
            />
            <MiniStat
              status="cancelled"
              label="Inactive"
              value={stats.inactiveFacilities}
              href="/dashboard/facilities?status=inactive"
            />
          </CardContent>
        </Card>

        {/* Bookings */}
        <Card
          className="overflow-hidden gap-4 py-0 pb-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all hover:bg-muted/50"
          onClick={() => router.push("/dashboard/bookings")}
        >
          <div className="h-1 bg-amber-500" />
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Bookings</CardTitle>
              <span className="text-xl font-semibold">
                {stats.pending + stats.confirmed + stats.cancelled}
              </span>
            </div>
          </CardHeader>
          <CardContent className="grid gap-2">
            <MiniStat
              status="pending"
              label="Pending"
              value={stats.pending}
              href="/dashboard/bookings?status=pending"
            />

            <MiniStat
              status="confirmed"
              label="Confirmed"
              value={stats.confirmed}
              href="/dashboard/bookings?status=confirmed"
            />

            <MiniStat
              status="cancelled"
              label="Cancelled"
              value={stats.cancelled}
              href="/dashboard/bookings?status=cancelled"
            />
          </CardContent>
        </Card>

        {/* Today */}
        <Card
          className="overflow-hidden gap-4 py-0 pb-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all hover:bg-muted/50"
          onClick={() => router.push("/dashboard/bookings/?range=today")}
        >
          <div className="h-1 bg-purple-500" />
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">
                Today's Booking
              </CardTitle>
              <span className="text-xl font-semibold">
                {stats.todayPendingBookings +
                  stats.todayConfirmedBookings +
                  stats.todayCancelledBookings}
              </span>
            </div>
          </CardHeader>
          <CardContent className="grid gap-2">
            <MiniStat
              status="pending"
              label="Pending"
              value={stats.todayPendingBookings}
              href="/dashboard/bookings?range=today&status=pending"
            />
            <MiniStat
              status="confirmed"
              label="Confirmed"
              value={stats.todayConfirmedBookings}
              href="/dashboard/bookings?range=today&status=confirmed"
            />
            <MiniStat
              status="cancelled"
              label="Cancelled"
              value={stats.todayCancelledBookings}
              href="/dashboard/bookings?range=today&status=cancelled"
            />
          </CardContent>
        </Card>
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest actions from users in your system
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-3 rounded-md p-2 hover:bg-muted transition-colors"
                  onClick={() => {
                    router.push(`${activity.href}`)
                  }}
                >
                  <ActivityTypeIndicator type={activity.type} />

                  <div className="flex-1 space-y-0.5">
                    <p className="text-sm font-medium leading-none">
                      {activity.user}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {activity.action}
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Charging Stations Overview</CardTitle>
            <CardDescription>
              Current status of charging infrastructure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Stations</span>
                <span className="font-bold">156</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Active Now</span>
                <span className="font-bold text-success">142</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Under Maintenance</span>
                <span className="font-bold text-warning">8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Offline</span>
                <span className="font-bold text-destructive">6</span>
              </div>
              <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-success"
                  style={{ width: "91%" }}
                  role="progressbar"
                  aria-valuenow={91}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Active stations percentage"
                />
              </div>
              <p className="text-center text-sm text-muted-foreground">
                91% of stations are operational
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
