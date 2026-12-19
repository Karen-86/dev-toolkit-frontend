"use client";

import React, { ReactElement, useState, useEffect, useId } from "react";
import { CreditCard, Settings, User, Laptop, Moon, Sun, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/index";

type SelectItemType = {
  value: string;
  label: string;
  isSelected?: boolean;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
};

type CommandPopoverProps = {
  items: SelectItemType[];
  onSelect?: (item: SelectItemType) => void;

  label?: string;
  placeholder?: string;

  className?: string;
  triggerClassName?: string;
  contentClassName?: string;

  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";

  successMessage?: string;
  errorMessage?: string;

  allowSearch?: boolean;
};

export function CommandPopover({
  items = [],
  onSelect = () => {},

  label = "",
  placeholder = "Search...",

  className = "",
  triggerClassName = "",
  contentClassName = "",

  side = "bottom",
  align = "center",

  successMessage = "",
  errorMessage = "",

  allowSearch = true,
}: CommandPopoverProps) {
  const [open, setOpen] = React.useState(false);

  const id = useId();

  const runCommand = (command: () => unknown) => {
    setOpen(false);
    command();
  };

  const { setTheme } = useTheme();

  return (
    <div className={`field grid items-center gap-1.5 relative  ${className}`}>
      {label && (
        <Label htmlFor={id} className="w-fit">
          {label}
        </Label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={id}
          render={
            <Button
              className={`text-slate-500 flex w-full justify-between ${triggerClassName}`}
              text={
                <>
                  {placeholder}
                  {/* <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                                   <span className="text-xs">⌘</span>J
                                 </kbd> */}
                </>
              }
              variant="outline"
              endIcon={<Search />}
              onClick={() => setOpen(true)}
            />
          }
          className={`combobox-demo-trigger w-full min-w-[0] cursor-pointer hover:bg-transparent`}
        ></PopoverTrigger>
        <PopoverContent
          side={side}
          align={align}
          // className={` p-0 combobox-demo-content w-full min-w-[350px] max-w-[350px] ${contentClassName}`}
          className={` p-0 combobox-demo-content w-[var(--anchor-width)] ${contentClassName}`}
        >
          <Command>
            {allowSearch && <CommandInput placeholder="Search..." />}
            <CommandList className={`${className}`}>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                {items.map((item, index) => {
                  if (index > 3) return null;
                  return (
                    <CommandItem
                      className=" cursor-pointer"
                      value={item.value}
                      key={`${item.value}-${index}`}
                      onSelect={(val) => {
                        // const selected = items.find((i) => i.value.toString() === val);
                        // if (selected) onSelect(selected);

                        onSelect(item);
                        setOpen(false);
                      }}
                    >
                      {item.startIcon && <span className="w-[16px] ">{item.startIcon}</span>}
                      <span className="command-demo-text flex-1">{item.label}</span>
                      {item.endIcon && <span className="ml-auto w-[16px] ">{item.endIcon}</span>}
                    </CommandItem>
                  );
                })}
              </CommandGroup>

              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem className="cursor-pointer">
                  <User />
                  <span>Profile</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem className="cursor-pointer">
                  <CreditCard />
                  <span>Billing</span>
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem className="cursor-pointer">
                  <Settings />
                  <span>Settings</span>
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />
              <CommandGroup heading="Theme">
                <CommandItem className="cursor-pointer" onSelect={() => runCommand(() => setTheme("light"))}>
                  <Sun />
                  Light
                </CommandItem>
                <CommandItem className="cursor-pointer" onSelect={() => runCommand(() => setTheme("dark"))}>
                  <Moon />
                  Dark
                </CommandItem>
                <CommandItem className="cursor-pointer" onSelect={() => runCommand(() => setTheme("system"))}>
                  <Laptop />
                  System
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {successMessage && <div className="valid-feedback text-green-600 text-xs">{successMessage}</div>}
      {errorMessage && <div className="invalid-feedback text-red-600 text-xs">{errorMessage}</div>}
    </div>
  );
}
