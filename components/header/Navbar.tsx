"use client";

import React from "react";
import LOCAL_DATA from "@/constants/localData";
import { ModeToggle, Button } from "@/components/index";
import { NavigationMenu } from "./NavigationMenu";
import { SidebarNavigationMenu } from "./SidebarNavigationMenu";
import Link from "next/link";

const { logo } = LOCAL_DATA.images;

export const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Products", href: "/products" },
  { title: "Dashboard", href: "/dashboard" },
];

export const dropdownLinksComponents: { title: string; href: string; description: string }[] = [
  {
    title: "Button",
    href: "/components/button",
    description: "",
  },
  {
    title: "Dropdown Menu",
    href: "/components/dropdown-menu",
    description: "",
  },
  {
    title: "Accordion",
    href: "/components/accordion",
    description: "",
  },
  {
    title: "Drawer",
    href: "/components/drawer",
    description: "",
  },
  {
    title: "Sheet",
    href: "/components/sheet",
    description: "",
  },
  {
    title: "Dialog",
    href: "/components/dialog",
    description: "",
  },
  {
    title: "Carousel",
    href: "/components/carousel",
    description: "",
  },
  {
    title: "Form",
    href: "/components/form",
    description: "",
  },
  {
    title: "Table",
    href: "/components/table",
    description: "",
  },
  {
    title: "Sonner",
    href: "/components/sonner",
    description: "",
  },
  {
    title: "Tabs",
    href: "/components/tabs",
    description: "",
  },
  {
    title: "Tooltip",
    href: "/components/tooltip",
    description: "",
  },
];

export const dropdownLInksHelpers: { title: string; href: string; description: string }[] = [
  {
    title: "Responsive",
    href: "/helpers/responsive",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  },
  {
    title: "Lazy Load",
    href: "/helpers/lazy-load",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  },
  {
    title: "Validation & Email handling",
    href: "/helpers/validation-and-email-handling",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  },
  {
    title: "Content Managment System",
    href: "/helpers/content-managment-system",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  },
  {
    title: "Pending",
    href: "/helpers/pending",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  },
];

export default function Navbar({ className = "" }) {
  return (
    <nav className={`navbar absolute w-full ${className}`}>
      <div className="container  py-3 flex items-center justify-between ">
        <Link href="/">
          <img src={logo} alt="" className="max-w-[50px] h-auto " />
        </Link>

        <NavigationMenu />

        <SidebarNavigationMenu />

        <div className="btn-group  gap-2 hidden lg:flex">
          <Button variant="outline" text="Button" />
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
}
