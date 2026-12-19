"use client";

import React, { ReactNode, ReactElement, useState, useEffect } from "react";
// import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type DropdownItem = {
  name?: string;
  isChecked: boolean;
  disabled?: boolean;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
  id: string;
};

type DropdownMenuCheckboxesProps = React.ComponentProps<typeof DropdownMenuContent> & {
  items: DropdownItem[];
  onCheckedChange: (value: { isChecked: boolean; item: DropdownItem }) => void;
  trigger?: ReactElement;
  buttonName?: string;
  title?: string;
  triggerClassName?: string;
  contentClassName?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  children?: ReactNode;
};

export function DropdownMenuCheckboxes({
  items = [],
  onCheckedChange = () => {},
  trigger = undefined,
  buttonName = "Open",
  title = "",
  contentClassName = "",
  triggerClassName = "",
  variant = "outline",
  children = null,
  ...props
}: DropdownMenuCheckboxesProps) {
  const [open, setOpen] = useState(false);

  const handleOpenChange = (openState: boolean) => {
    setOpen(openState);
  };

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        render={
          trigger || (
            <Button variant={variant} size="sm">
              {buttonName}
              <ChevronDown />
            </Button>
          )
        }
        className={`dropdown-menu-checkboxes-trigger ${triggerClassName}`}
      ></DropdownMenuTrigger>
      <DropdownMenuContent
        side={props.side}
        align={props.align}
        className={`w-56 mx-3 dropdown-menu-checkboxes-content ${contentClassName}`}
        {...props}
      >
        {title && <DropdownMenuLabel>{title}</DropdownMenuLabel>}
        {/* <DropdownMenuSeparator /> */}
        {items.length
          ? items.map((item, index) => {
              return (
                <DropdownMenuCheckboxItem
                  key={`${item.id}-${index}`}
                  checked={item.isChecked}
                  onCheckedChange={(isChecked) => onCheckedChange({ isChecked, item })}
                  disabled={item.disabled}
                  className="dropdown-menu-checkbox-item flex items-center gap-2"
                >
                  {item.startIcon && <span className="">{item.startIcon}</span>}
                  {item.name}
                  {item.endIcon && <span className="ml-auto">{item.endIcon}</span>}
                </DropdownMenuCheckboxItem>
              );
            })
          : ""}
        {children}
        {!items.length && !children && <div className="text-slate-400 text-sm px-2">Empty</div>}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
