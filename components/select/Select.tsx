"use client";

import React, { ReactElement, useId } from "react";
import {
  Select as UISelect,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const outlineButtonStyle =
  "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50";

export type SelectItemType = {
  label: string | number;
  value: string | number;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
};

type SelectProps = {
  items: SelectItemType[];
  value: string; // controlled
  onChange: (item: SelectItemType) => void;

  label?: string;
  placeholder?: string;

  className?: string;
  triggerClassName?: string;
  contentClassName?: string;

  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";

  errorMessage?: string;
  successMessage?: string;
};

export function Select({
  items = [],
  value,
  onChange = () => {},

  label,
  placeholder = "Select",

  className = "",
  triggerClassName = "",
  contentClassName = "",

  side = "bottom",
  align = "start",

  errorMessage = "",
  successMessage = "",
}: SelectProps) {
  const id = useId();

  const selectedItem = items.find((i) => i.value.toString() === value);

  return (
    <div className={`grid gap-1 ${className}`}>
      {label && (
        <Label htmlFor={id} className="text-xs uppercase tracking-wide font-medium">
          {label}
        </Label>
      )}

      <UISelect
        items={items}
        value={value}
        onValueChange={(val) => {
          const selected = items.find((i) => i.value.toString() === val);
          if (selected) onChange(selected);
        }}
      >
        <SelectTrigger id={id} className={`w-full cursor-pointer ${triggerClassName} ${outlineButtonStyle}`}>
          {/* <SelectValue placeholder={placeholder} className="" /> */}

          {selectedItem?.startIcon && <span className="w-[16px] ">{selectedItem.startIcon}</span>}
          <span className="truncate flex-1 text-left">
            {selectedItem ? selectedItem.label : <span className="text-muted-foreground">{placeholder}</span>}
          </span>
          {selectedItem?.endIcon && <span className="ml-auto w-[16px] ">{selectedItem.endIcon}</span>}
        </SelectTrigger>

        <SelectContent
          side={side}
          align={align}
          className={`max-h-[300px]  ${contentClassName} `} // add no-scrollbar to hide scroll
          alignItemWithTrigger={false}
        >
          <SelectGroup>
            {/* <SelectLabel>Fruits</SelectLabel> */}
            {items.length ? (
              // add max width for truncate to work
              items.map((item, index) => (
                <SelectItem
                  key={`${item.value}-${index}`}
                  value={item.value.toString()}
                  className="cursor-pointer py-2"
                >
                  <div className=" flex items-center gap-2 w-[var(--anchor-width)] pr-15">
                    {item.startIcon && <div className="w-[16px]">{item.startIcon}</div>}
                    <div className="flex-1  truncate">{item.label}</div>
                    {item.endIcon && <div className="ml-auto w-[16px] ">{item.endIcon}</div>}
                  </div>
                </SelectItem>
              ))
            ) : (
              <SelectItem value="empty" disabled>
                Empty
              </SelectItem>
            )}
          </SelectGroup>
        </SelectContent>
      </UISelect>

      {successMessage && <div className="text-green-600 text-xs">{successMessage}</div>}
      {errorMessage && <div className="text-red-600 text-xs">{errorMessage}</div>}
    </div>
  );
}
