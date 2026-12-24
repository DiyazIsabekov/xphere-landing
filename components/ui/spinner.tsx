import { CircleNotchIcon } from "@phosphor-icons/react/ssr";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Spinner({ className, ...props }: ComponentProps<typeof CircleNotchIcon>) {
  return (
    <CircleNotchIcon
      {...props}
      aria-hidden="true"
      className={cn("size-4 motion-safe:animate-spin", className)}
    />
  );
}
