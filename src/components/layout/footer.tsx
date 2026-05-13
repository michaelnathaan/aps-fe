import { cn } from "@/lib/utils";

import { useSidebar } from "./sidebar-context";

export function Footer() {
	return (
		<footer className="border-t bg-background px-4 py-4 lg:px-6">
			<div className="flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
				<p>
					&copy; {new Date().getFullYear()} Permata Senayan. All rights reserved.
				</p>
				<p>
					Version {process.env.NEXT_PUBLIC_APP_VERSION}
				</p>
			</div>
		</footer>
	);
}
