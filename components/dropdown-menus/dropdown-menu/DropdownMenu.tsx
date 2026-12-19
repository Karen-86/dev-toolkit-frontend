"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu as UIDropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ReactNode, ReactElement, useState } from "react";
import { ChevronDown } from "lucide-react";

type DropdownItem = {
  name?: string;
  isSelected?: boolean;
  disabled?: boolean;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
  shortcut?: string;
  id: string;
};

type DropdownMenuProps = React.ComponentProps<typeof DropdownMenuContent> & {
  items: DropdownItem[];
  onItemClick: (item: DropdownItem) => void;
  trigger?: ReactElement;
  buttonName?: string;
  title?: string;
  contentClassName?: string;
  triggerClassName?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  children?: ReactNode;
  // side?: "top" | "right" | "bottom" | "left" | undefined;
  // align?: "center" | "start" | "end" | undefined;
};

export function DropdownMenu({
  items = [],
  onItemClick = () => {},
  trigger = undefined,
  buttonName = "Open",
  title = "",
  contentClassName = "",
  triggerClassName = "",
  variant = "outline",
  children = null,
  ...props
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);

  const handleOpenChange = (openState: boolean) => {
    setOpen(openState);
  };

  return (
    <UIDropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        render={
          trigger ||
          <Button variant={variant} size="sm">
            {buttonName}
            <ChevronDown />
          </Button>
        }
        className={`dropdown-menu-demo-trigger ${triggerClassName}`}
      >

      </DropdownMenuTrigger>
      <DropdownMenuContent
        className={`w-56 mx-3 dropdown-menu-demo-content ${contentClassName}`}
        side={props.side}
        align={props.align}
      >
        <DropdownMenuGroup>
          {title && <DropdownMenuLabel>{title}</DropdownMenuLabel>}
          {/* <DropdownMenuSeparator /> */}

          {items.length
            ? items.map((item, index) => {
                return (
                  <DropdownMenuItem
                    id={item.id}
                    key={index}
                    disabled={item.disabled}
                    onClick={()=>onItemClick(item)}
                    className={`${item.isSelected ? "text-green-700!" : ""}`}
                  >
                    {item.startIcon && <span>{item.startIcon}</span>}
                    <span>{item.name}</span>
                    {item.shortcut && <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>}
                    {item.endIcon && <span className="ml-auto">{item.endIcon}</span>}
                  </DropdownMenuItem>
                );
              })
            : ""}
          {children}
          {!items.length && !children && <div className="text-slate-400 text-sm px-2">Empty</div>}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </UIDropdownMenu>
  );
}
