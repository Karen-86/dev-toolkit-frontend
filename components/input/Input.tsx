"use client";

import React, {  ReactNode, useId } from "react";
import { Label } from "@/components/ui/label";
import { Input as UIInput } from "@/components/ui/input";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
  inputClassName?: string;
  label?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
};

export function Input({
  className = "",
  inputClassName = "",
  label = "",
  successMessage = "",
  errorMessage = "",
  ...props
}: InputProps) {
  const id = useId();

  return (
    <div className={`field grid items-center gap-1.5 relative ${className}`}>
      {label && (
        <Label htmlFor={id} className="w-fit">
          {label}
        </Label>
      )}
      <UIInput id={id} {...props}  className={`${inputClassName}`} />
      {successMessage && <div className="valid-feedback text-green-600 text-xs">{successMessage}</div>}
      {errorMessage && <div className="invalid-feedback text-red-600 text-xs">{errorMessage}</div>}
    </div>
  );
}
