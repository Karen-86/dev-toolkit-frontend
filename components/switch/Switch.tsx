"use client";

import React, { useId } from "react";
import { Label } from "@/components/ui/label";
import { Switch as UISwitch } from "@/components/ui/switch";

type SwitchDemoProps =  React.ComponentPropsWithoutRef<typeof UISwitch> & {
  className?: string;
  label?: string;
  variant?: "primary" | "success" | "warning" | "danger" | "dark" | "";
};

const variants: { [key: string]: string } = {
//   success: "text-green-600 [&>[data-state='checked']]:bg-green-600",
  success: "[&_[data-slot=switch][data-checked]]:!border-green-600 [&_[data-slot=switch][data-checked]]:!bg-green-600 text-green-600",
};

export function Switch({ className = "", label = "", variant = "", ...props }: SwitchDemoProps) {
  const id = useId();

  return (
    <div className={`switch flex items-center space-x-2 ${className} ${variants[variant]}`}>
      <UISwitch
        id={id}
        {...props}
        className={`cursor-pointer `}
      />
      {label && <Label htmlFor={id} className=" peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-70">{label}</Label>}
    </div>
  );
}
