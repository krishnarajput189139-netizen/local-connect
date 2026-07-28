import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary-50 text-primary-700",
        secondary: "border-transparent bg-secondary-50 text-secondary-700",
        accent: "border-transparent bg-accent-50 text-accent-700",
        success: "border-transparent bg-green-50 text-green-700",
        warning: "border-transparent bg-yellow-50 text-yellow-800",
        danger: "border-transparent bg-red-50 text-red-700",
        outline: "border-border text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
