import type { ButtonHTMLAttributes } from "react";
import {
  Button as ConsoleButton,
  buttonVariants as consoleButtonVariants,
  type ButtonProps as ConsoleButtonProps,
} from "@quinus-yj/vetinari-console-ui";
import { cn } from "@/lib/utils";

export type ButtonVariant = "ghost" | "outline" | "primary";
export type ButtonProps = Omit<ConsoleButtonProps, "variant"> & { variant?: ButtonVariant };

const primaryClasses = "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90";

export function buttonVariants({
  className,
  variant = "ghost",
}: {
  className?: string;
  variant?: ButtonVariant;
}) {
  return cn(
    consoleButtonVariants({ variant: variant === "primary" ? "ghost" : variant }),
    variant === "primary" && primaryClasses,
    className,
  );
}

export function Button({
  className,
  variant = "ghost",
  ...props
}: ButtonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <ConsoleButton
      variant={variant === "primary" ? "ghost" : variant}
      className={cn(variant === "primary" && primaryClasses, className)}
      {...props}
    />
  );
}
