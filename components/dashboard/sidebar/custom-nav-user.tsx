"use client";
import React, { useState, useEffect } from "react";

import {
  BadgeCheck,
  Bell,
  CreditCard,
  LogOut,
  Sparkles,
  Sun,
  Moon,
  Package,
  ChevronDown,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCAL_DATA } from "@/constants/index";

const { avatarPlaceholderImage, ellipsisPreloaderImage } = LOCAL_DATA.images;

export const CustomNavUser = ({
  user = null,
  trigger = null,
  triggerClassName = "",
  contentClassName = "",
  align = "end",
}: any) => {
  const { theme, systemTheme, setTheme } = useTheme();

  const handleCycleTheme = () => {
    if (theme === "light" || theme == 'system') setTheme("dark");
    // else if (theme === "dark") setTheme("system");
    // else setTheme("light");
    else if (theme === "dark") setTheme("light");
  };

  return (
    <DropdownMenu modal={false}>
      {trigger || (
        <DropdownMenuTrigger
          className={` ${triggerClassName} ${user ? "cursor-pointer": "cursor-not-allowed"} flex cursor-pointer items-center justify-center gap-2 rounded-sm px-2 py-1 ml-2 outline-none hover:bg-gray-50 dark:hover:bg-secondary`}
        >
          <Avatar className="h-8 w-8 rounded-full border overflow-hidden">
            <AvatarImage src={user?.base64PhotoURL || user?.photoURL} alt={user?.name} />
            <AvatarFallback className="rounded-full">
              <img src={avatarPlaceholderImage} alt="" />
            </AvatarFallback>
          </Avatar>
          <div className="user-details flex w-full items-center justify-between gap-2">
            {user?.name ? (
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user?.name}</span>
                <span className="truncate text-xs text-gray-500">{user?.email}</span>
              </div>
            ) : (
              <img className="max-w-[45px]" src={ellipsisPreloaderImage} alt="" />
            )}

            <ChevronDown className="ml-auto size-4" />
          </div>
        </DropdownMenuTrigger>
      )}
      {user && (
        <DropdownMenuContent
          className={`${contentClassName} w-[95vw] max-w-[350px] rounded-lg p-0`}
          side={"bottom"}
          align={align}
          sideOffset={4}
        >
          <div className="p-0 font-normal">
            <div className="flex items-center gap-4 px-5 py-4 text-left text-sm">
              <Avatar className="h-8 w-8 rounded-full overflow-hidden">
                <AvatarImage src={user?.base64PhotoURL || user?.photoURL} alt={user?.name} />
                <AvatarFallback className="rounded-full">
                  <img src={avatarPlaceholderImage} alt="" />
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user?.name}</span>
                <span className="truncate text-xs text-gray-500">{user?.email}</span>
              </div>
            </div>
          </div>

          {/* <DropdownMenuGroup>
            <DropdownMenuItem>
              <BadgeCheck />
              Account
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Bell />
              Notifications
            </DropdownMenuItem>
          </DropdownMenuGroup> */}

          <DropdownMenuSeparator className="m-0" />
          <DropdownMenuItem
            render={
              <Link className="" href="#/">
                <Package className="w-8!" />
                My Orders
              </Link>
            }
            className="cursor-pointer rounded-none px-5 py-4"
          ></DropdownMenuItem>
          <DropdownMenuSeparator className="m-0" />
          <DropdownMenuItem
            render={
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <Settings className="w-8!" />
                Manage Account
              </div>
            }
            className="cursor-pointer rounded-none px-5 py-4"
          ></DropdownMenuItem>

          <DropdownMenuSeparator className="m-0" />
          <DropdownMenuItem className="cursor-pointer rounded-none px-5 py-4" onClick={handleCycleTheme}>
            <Sun className="h-[1.2rem] w-8! scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[1.2rem] w-8! scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            {theme}
          </DropdownMenuItem>
          <DropdownMenuSeparator className="m-0" />
          <DropdownMenuItem className="cursor-pointer rounded-none px-5 py-4" onClick={() => {}}>
            <LogOut className="w-8!" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
};
