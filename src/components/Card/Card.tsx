import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const cardVariants = cva(
  "rounded-lg p-6 transition-all duration-300 cursor-pointer",
  {
    variants: {
      variant: {
        light: "bg-white text-gray-800 shadow-lg hover:shadow-xl",
        dark: "bg-slate-800 text-white shadow-md hover:shadow-lg",
        outline:
          "border border-gray-300 bg-transparent text-gray-800 dark:border-gray-700",
      },
      hoverEffect: {
        none: "",
        scale: "hover:scale-[1.02]",
        shadow: "hover:shadow-xl",
      },
    },
    defaultVariants: {
      variant: "light",
      hoverEffect: "scale",
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
  title?: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      asChild = false,
      title,
      description,
      children,
      className,
      variant,
      image,
      hoverEffect,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "div";

    return (
      <Comp
        ref={ref}
        className={cn(cardVariants({ variant, hoverEffect,   }))}
        {...props}
      >
        {image && (
          <img
            src={image}
            alt={title || "Card image"}
            className="w-full h-70 object-cover rounded-md mb-4"
          />
        )}
        {title && (
          <h3 className="font-semibold text-lg mb-2 text-[inherit]">{title}</h3>
        )}

        {description && (
          <p className="text-gray-500 mb-4 text-[inherit]">{description}</p>
        )}

        {children}
      </Comp>
    );
  }
);

Card.displayName = "Card";
export { Card, cardVariants };
