import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Sheet, Accordion } from "@/components/index";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks, dropdownLinksComponents, dropdownLInksHelpers } from "./Navbar";

export function SidebarNavigationMenu() {
  const pathname = usePathname();
  return (
    <Sheet
      title="Menu"
      description="Lorem ipsum dolor."
      side="left"
      contentClassName=" overflow-y-auto "
      trigger={
        <Button size="icon" variant="ghost" className="lg:hidden cursor-pointer">
          <Menu />
        </Button>
      }
    >
      {(onClose) => (
        <nav className="navbar">
          <ul className="mt-[20px]">
            {navLinks.map((item) => {
              const activeLink = (item.href === "/" && pathname === "/") || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <li key={item.title} className="list-none">
                  <Link
                    href={item.href}
                    className={`block py-2 px-4 hover:bg-slate-100 ${activeLink ? "text-gray-500" : ""}`}
                    onClick={() => {
                      onClose();
                      // setTimeout(() => router.push(item.href), 100); // when need a anchor scroll
                    }}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Accordion
            triggerClassName="text-[16px] font-normal !no-underline py-2 px-4 hover:bg-slate-100 rounded-md"
            items={[
              {
                trigger: "Components",
                content: (
                  <ul>
                    {dropdownLinksComponents.map((item, index) => {
                      const activeLink = pathname.startsWith(item.href);
                      return (
                        <Link
                          key={index}
                          href={item.href}
                          className={`block py-2 px-4 hover:bg-slate-100 rounded-md ${activeLink ? "text-success" : ""}`}
                          onClick={onClose}
                        >
                          {item.title}
                        </Link>
                      );
                    })}
                  </ul>
                ),
              },
              {
                trigger: "Helpers",
                content: (
                  <ul>
                    {dropdownLInksHelpers.map((item, index) => {
                      const activeLink = pathname.startsWith(item.href);
                      return (
                        <Link
                          key={index}
                          href={item.href}
                          className={`block py-2 px-4 hover:bg-slate-100 rounded-md ${activeLink ? "text-success" : ""}`}
                          onClick={onClose}
                        >
                          {item.title}
                        </Link>
                      );
                    })}
                  </ul>
                ),
              },
            ]}
          />
        </nav>
      )}
    </Sheet>
  );
}
