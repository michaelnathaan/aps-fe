"use client";

import {
	Activity,
	DollarSign,
	TrendingUp,
	Users,
	type LucideIcon,
} from "lucide-react";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Dummy data
const stats = [
	{
		title: "Total Users",
		value: "12,345",
		change: "+12%",
		changeType: "positive" as const,
		icon: Users,
		description: "from last month",
	},
	{
		title: "Active Sessions",
		value: "1,234",
		change: "+5%",
		changeType: "positive" as const,
		icon: Activity,
		description: "currently online",
	},
	{
		title: "Revenue",
		value: "Rp 45.6M",
		change: "+18%",
		changeType: "positive" as const,
		icon: DollarSign,
		description: "from last month",
	},
	{
		title: "Growth",
		value: "23%",
		change: "+2%",
		changeType: "positive" as const,
		icon: TrendingUp,
		description: "year over year",
	},
];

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
	change: string;
	changeType: "positive" | "negative" | "neutral";
	icon: LucideIcon;
	description: string;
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
				<Icon
					className="h-4 w-4 text-muted-foreground"
					aria-hidden="true"
				/>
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
	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div>
				<h2 className="text-2xl font-bold tracking-tight">KONTOL</h2>
				<p className="text-muted-foreground">
					Welcome back! Here&apos;s an overview of your admin panel.
				</p>
			</div>

			{/* Stats Grid */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				{stats.map((stat) => (
					<StatCard key={stat.title} {...stat} />
				))}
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
						<div className="space-y-4">
							{recentActivity.map((activity) => (
								<div
									key={activity.id}
									className="flex items-center gap-4"
								>
									<ActivityTypeIndicator type={activity.type} />
									<div className="flex-1 space-y-1">
										<p className="text-sm font-medium leading-none">
											{activity.user}
										</p>
										<p className="text-sm text-muted-foreground">
											{activity.action}
										</p>
									</div>
									<p className="text-sm text-muted-foreground">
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
