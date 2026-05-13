import { MiniStatProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function MiniStat({ label, value, href, status }: MiniStatProps) {
  const router = useRouter();
  const clickable = !!href;
  const statusColor: Record<string, string> = {
    pending: "bg-amber-500",
    confirmed: "bg-emerald-500",
    cancelled: "bg-red-500",
    users: "bg-black",
    undefined: "bg-gray-400",
  };

  return (
    <div
      onClick={
        clickable
          ? (e) => {
              e.stopPropagation();
              router.push(href);
            }
          : undefined
      }
      className={cn(
        "flex items-center justify-between rounded-sm px-2 py-1",
        clickable && "cursor-pointer hover:bg-muted transition-colors",
      )}
    >
      <span className="text-sm text-muted-foreground flex items-center gap-2">
        {/* Bullet */}
        {status && (
          <span
            className={cn(
              "h-2 w-2 rounded-full inline-block",
              statusColor[status] || statusColor.undefined,
            )}
          />
        )}
        {label}
      </span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
