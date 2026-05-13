"use client";

import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

type NavigationProps = {
  label: string;
  value: string;
};

function Navigation(props: NavigationProps): React.ReactElement {
  const pathName = usePathname();
  const router = useRouter();
  const isActive = pathName === props.value;

  return (
    <button
      onClick={() => router.push(props.value)}
      className={cn(
        "flex min-w-[100px] h-full text-center items-center justify-center px-4 py-2 pt-4 border-b-4 transition-colors",
        isActive
          ? "border-nav-primary hover:border-nav-primary hover:text-nav-text-primary bg-nav-primary text-nav-secondary font-bold"
          : "border-transparent hover:bg-accent hover:border-nav-primary hover:text-nav-primary-background hover:font-bold",
      )}
    >
      {props.label}
    </button>
  );
}

export default Navigation;
