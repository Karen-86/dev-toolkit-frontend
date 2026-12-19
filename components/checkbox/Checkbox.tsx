"use client";
import React, { useId } from "react";
import { Checkbox as UICheckbox } from "@/components/ui/checkbox";

type CheckboxProps = React.ComponentPropsWithoutRef<typeof UICheckbox> & {
  className?: string;
  label?: string;
  variant?: "primary" | "success" | "warning" | "danger" | "dark" | "";
};

const variants: { [key: string]: string } = {
  success:
    "[&_[data-slot=checkbox][data-checked]]:!border-green-600 [&_[data-slot=checkbox][data-checked]]:!bg-green-600 text-green-600 ",
};

export function Checkbox({ className = "", label = "", variant = "", ...props }: CheckboxProps) {
  const id = useId();

  return (
    <div className={`checkbox flex items-center space-x-2 select-none ${className} ${variants[variant]}`}>
      <UICheckbox id={`${id}`} {...props} className={`cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50`}   />
      {label && (
        <label
          htmlFor={`${id}`}
          className="text-sm font-medium leading-none peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-70"
        >
          {label}
        </label>
      )}
    </div>
  );
}
