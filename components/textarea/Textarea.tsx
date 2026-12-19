"use client";

import React, {  ReactNode, useId } from "react";
import { Label } from "@/components/ui/label";
import { Textarea as UITextarea } from "@/components/ui/textarea"

type InputProps = React.InputHTMLAttributes<HTMLTextAreaElement> & {
  className?: string;
  inputClassName?: string;
  label?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
};

export function Textarea({
  className = "",
  inputClassName = "",
  label = "",
  successMessage = "",
  errorMessage = "",
  ...props
}: InputProps) {
  const id = useId()


  return (
    <div className={`field grid items-center gap-1.5 ${className}`}>
      {label && <Label htmlFor={id} className="w-fit">{label}</Label>}
      <UITextarea
        id={id}
        {...props}
        className={`${inputClassName} min-h-[100px]`}
      />
      {successMessage && <div className="valid-feedback text-green-600 text-xs">{successMessage}</div>}
      {errorMessage && <div className="invalid-feedback text-red-600 text-xs">{errorMessage}</div>}
    </div>
  );
}
