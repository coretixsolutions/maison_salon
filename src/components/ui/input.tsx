import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { controlClass } from "@/components/ui/field";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...rest }, ref) {
    return <input ref={ref} className={cn(controlClass, className)} {...rest} />;
  },
);
