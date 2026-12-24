"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border text-base font-medium transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-64 data-loading:select-none sm:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    defaultVariants: { size: "default", variant: "default" },
    variants: {
      size: {
        default: "h-9 px-3 sm:h-8",
        icon: "size-9 sm:size-8",
        "icon-lg": "size-10 sm:size-9",
        "icon-sm": "size-8 sm:size-7",
        "icon-xl": "size-11 sm:size-10",
        "icon-xs": "size-7 rounded-md sm:size-6",
        lg: "h-10 px-3.5 sm:h-9",
        sm: "h-8 gap-1.5 px-2.5 sm:h-7",
        xl: "h-11 px-4 text-lg sm:h-10 sm:text-base",
        xs: "h-7 gap-1 rounded-md px-2 text-sm sm:h-6 sm:text-xs",
      },
      variant: {
        default: "border-primary bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover",
        destructive: "border-destructive bg-destructive text-white shadow-xs hover:bg-destructive/90",
        "destructive-outline": "border-input bg-background text-destructive shadow-xs hover:border-destructive",
        ghost: "border-transparent text-foreground hover:bg-surface",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
        outline: "border-input bg-background text-foreground shadow-xs hover:bg-surface",
        secondary: "border-transparent bg-surface text-foreground hover:bg-surface-raised",
      },
    },
  },
);

export interface ButtonProps extends useRender.ComponentProps<"button"> {
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  loading?: boolean;
}

export function Button({
  className, variant, size, render, children, loading = false, disabled, type, tabIndex, onClickCapture, ...props
}: ButtonProps) {
  const isDisabled = loading || disabled;
  const defaultProps = {
    children: loading ? (
      <>
        <span className="opacity-0">{children}</span>
        <Spinner className="absolute" data-slot="button-loading-indicator" />
      </>
    ) : children,
    className: cn(buttonVariants({ className, size, variant })),
    "aria-busy": loading || undefined,
    "aria-disabled": render && isDisabled ? true : undefined,
    "data-loading": loading ? "" : undefined,
    "data-slot": "button",
    disabled: render ? undefined : isDisabled,
    tabIndex: render && isDisabled ? -1 : tabIndex,
    type: render ? undefined : (type ?? "button"),
    onClickCapture(event: React.MouseEvent<HTMLButtonElement>) {
      if (isDisabled) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      onClickCapture?.(event);
    },
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  });
}

export default Button;
