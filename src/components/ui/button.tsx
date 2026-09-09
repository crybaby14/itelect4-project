import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-blue-600 text-white hover:bg-blue-700",

        outline:
          "border border-gray-300 bg-white text-gray-900 hover:bg-gray-100",

        secondary:
          "bg-gray-200 text-gray-900 hover:bg-gray-300",

        destructive:
          "bg-red-600 text-white hover:bg-red-700",

        ghost:
          "hover:bg-gray-100 text-gray-900",

        link:
          "text-blue-600 underline-offset-4 hover:underline",
      },

      size: {
        default: "h-9 px-4",

        sm: "h-8 px-3",

        lg: "h-10 px-6",

        icon: "h-9 w-9",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      className={cn(
        buttonVariants({
          variant,
          size,
          className,
        })
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };