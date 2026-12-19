
"use client";

import React, { useState, useEffect, ReactElement, useId } from "react";
import { CreditCard, Settings, User, Laptop, Moon, Sun } from "lucide-react";
// import { type DialogProps } from "@radix-ui/react-dialog";
import {
  Command,
  CommandDialog as UICommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Button } from "@/components/index";
import { Search } from "lucide-react";
import { useTheme } from "next-themes";
import { DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

type SelectItemType = {
  value: string;
  label: string;
  isSelected?: boolean;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
};

type CommandProps = {
  items: SelectItemType[];
  onSelect?: (item: SelectItemType) => void;

  label?: string;
  placeholder?: string;

  className?: string;
  triggerClassName?: string;
  contentClassName?: string;

  allowSearch?: boolean;
};

export function CommandDialog({
  items = [],
  onSelect = () => {},

  label = "",
  placeholder = "Search...",

  className = "",
  triggerClassName = "",
  contentClassName = "",

  allowSearch = true,
}: CommandProps) {
  const [open, setOpen] = useState(false);

  const id = useId();

  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  return (
    <div className={`field grid items-center gap-1.5 relative ${className}`}>
      {label && (
        <Label htmlFor={id} className="w-fit">
          {label}
        </Label>
      )}
      <Button
        id={id}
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

      <UICommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <DialogTitle className="sr-only">Search</DialogTitle>
          {allowSearch && <CommandInput placeholder="Search..." />}
          <CommandList className={`${contentClassName}`}>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              {items.map((item, index) => {
                if (index > 3) return null;
                return (
                  <CommandItem
                    key={`${item.value}-${index}`}
                    value={item.value}
                    onSelect={(val) => {
                      const selected = items.find((i) => i.value.toString() === val);

                      if (selected) onSelect(selected);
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
              <CommandItem>
                <User />
                <span>Profile</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCard />
                <span>Billing</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Settings />
                <span>Settings</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />
            <CommandGroup heading="Theme">
              <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
                <Sun />
                Light
              </CommandItem>
              <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
                <Moon />
                Dark
              </CommandItem>
              <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
                <Laptop />
                System
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </UICommandDialog>
    </div>
  );
}
