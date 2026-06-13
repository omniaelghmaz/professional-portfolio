import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-charcoal text-ivory shadow-soft hover:bg-charcoal/90 hover:shadow-card",
        rose: "bg-gradient-to-r from-rose-gold to-champagne text-charcoal shadow-soft hover:opacity-95 hover:shadow-card",
        outline:
          "border border-rose-gold/40 bg-transparent text-charcoal hover:bg-nude/50 hover:border-rose-gold/60",
        ghost: "text-charcoal hover:bg-nude/60 hover:text-charcoal",
        whatsapp:
          "bg-[#25D366] text-white shadow-soft hover:bg-[#20BD5A] hover:shadow-card",
        secondary: "bg-nude text-charcoal shadow-soft hover:bg-nude/80",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
