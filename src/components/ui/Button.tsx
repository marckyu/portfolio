import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { spring, scale } from "../../lib/motion";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = HTMLMotionProps<"a"> & {
  variant?: ButtonVariant;
  children?: ReactNode;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-[var(--md-primary)] text-[#10131a] hover:brightness-110",
  secondary: "bg-transparent border border-[var(--md-outline)] text-[var(--text-0)] hover:bg-white/5 hover:border-white/30",
  ghost: "text-[var(--text-1)] hover:text-[var(--text-0)]",
};

export const Button = forwardRef<HTMLAnchorElement, ButtonProps>(
  ({ className = "", variant = "primary", children, ...props }, ref) => {
    // Colour changes are named and short (200ms); the press is the only motion.
    const baseStyles =
      "inline-flex items-center justify-center gap-2 px-6 py-3 font-medium font-sans tracking-wide " +
      "transition-[background-color,border-color,color,filter] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] " +
      "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-primary)]";

    return (
      <motion.a
        ref={ref}
        initial={{ transform: "scale(1)" }}
        whileTap={{ transform: `scale(${scale.press})` }}
        transition={spring.press}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </motion.a>
    );
  }
);

Button.displayName = "Button";
