"use client";

import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  NavigationMenu as UINavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { usePathname } from "next/navigation";

import { navLinks, dropdownLinksComponents, dropdownLInksHelpers } from "./Navbar";

export function NavigationMenu() {
  const pathname = usePathname();

  return (
    // <NavigationMenu className={`hidden lg:flex navigation-menu`} delayDuration={0}>
    <UINavigationMenu className={`hidden lg:flex navigation-menu`}>
      <NavigationMenuList>
        {navLinks.map(({ href, title }, index) => {
          const activeLink = (href === "/" && pathname === "/") || (href !== "/" && pathname.startsWith(href));
          return (
            <NavigationMenuItem key={index}>
              <NavigationMenuLink
                render={
                  <Link href={href} passHref>
                    {title}
                  </Link>
                }
                className={`${navigationMenuTriggerStyle()}
                 ${activeLink ? "text-gray-500 hover:text-gray-500 focus:text-gray-500" : ""}`}
                //    delete after some time
                // className={cn(
                //   navigationMenuTriggerStyle(),
                //   activeLink ? "text-gray-500 hover:text-gray-500 focus:text-gray-500" : "",
                // )}
              ></NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}

        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={`cursor-pointer ${pathname.startsWith("/components") ? "text-gray-500 focus:text-gray-500 hover:!text-gray-500" : ""}`}
          >
            Components
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-1 p-4 md:w-[400px] md:grid-cols-2 lg:w-[500px]">
              {dropdownLinksComponents.map((component, index) => (
                <ListItem key={index} title={component.title} href={component.href}>
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={`cursor-pointer ${pathname.startsWith("/helpers") ? "text-gray-500 focus:text-gray-500 hover:!text-gray-500" : ""}`}
          >
            Helpers
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-1 p-4 md:w-[400px] md:grid-cols-2 lg:w-[500px]">
              {dropdownLInksHelpers.map((component, index) => (
                <ListItem key={index} title={component.title} href={component.href}>
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </UINavigationMenu>
  );
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(
  ({ className, title, children, href = "", ...props }, ref) => {
    const pathname = usePathname();

    const activeLink = (href === "/" && pathname === "/") || (href !== "/" && pathname.startsWith(href));

    return (
      <li>
        <NavigationMenuLink
          render={
            <Link ref={ref} href={href} {...props} passHref>
              <div
                className={`${className} group select-none space-y-1 cursor-pointer rounded-md p-3 leading-none transition-colors
                 ${activeLink ? "text-gray-500 hover:text-gray-500 focus:text-gray-500" : ""}`}
                //    delete after some time
                // className={cn(
                //   "group select-none space-y-1 cursor-pointer rounded-md p-3 leading-none transition-colors",
                //   className,
                //   activeLink ? "text-gray-500 hover:text-gray-500 focus:text-gray-500" : "",
                // )}
              >
                <div
                  className={` text-sm leading-none ${
                    children
                      ? "font-medium text-gray-800 group-hover:text-primary"
                      : "font-normal text-gray-600 group-hover:text-primary"
                  }`}
                >
                  {title}
                </div>
                {children && (
                  <p className="line-clamp-2 text-sm leading-snug text-muted-foreground group-hover:text-primary">
                    {children}
                  </p>
                )}
              </div>
            </Link>
          }
        />
      </li>
    );
  },
);

ListItem.displayName = "ListItem";

// ==========================================================================
// NORMAL DROPDOWN VERSION

// import {
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuGroup,
//   DropdownMenuSub,
//   DropdownMenuSubTrigger,
//   DropdownMenuPortal,
//   DropdownMenuSubContent,
// } from "@/components/ui/dropdown-menu";

// import { DropdownMenuDemo, ModeToggle, ButtonDemo, SheetDemo, AccordionDemo } from "@/components/index.js";
// import { Mail, UserPlus, Users, ChevronDown, Menu } from "lucide-react";
// import { Button } from "../ui/button";

// export function NavigationMenu() {
//   const pathname = usePathname();
//   return (
//     <ul className=" gap-2 items-center hidden md:flex">
//       {navLinks.map((item) => {
//         const activeLink =
//           (item.href === "/" && pathname === "/") || (item.href !== "/" && pathname.startsWith(item.href));
//         return (
//           <li key={item.title} className="">
//             <Link
//               href={item.href}
//               className={`py-2 px-4 hover:bg-slate-100 rounded-md ${activeLink ? "text-green-700" : ""}`}
//             >
//               {item.title}
//             </Link>
//           </li>
//         );
//       })}
//       <DropdownMenuDemo
//         defaultItems={[]}
//         trigger={
//           <Button variant="ghost" className="font-normal text-[16px]">
//             Components
//             <ChevronDown />
//           </Button>
//         }
//       >
//         {dropdownLinksComponents.map((item, index) => {
//           const activeLink = pathname.startsWith(item.href);
//           return (
//             <DropdownMenuItem key={index} asChild className="cursor-pointer">
//               <Link href={item.href} className={`flex w-[100%] ${activeLink ? "text-green-700" : ""}`}>
//                 {item.title}
//               </Link>
//             </DropdownMenuItem>
//           );
//         })}

//         <DropdownMenuSeparator />

//         <DropdownMenuSub>
//           <DropdownMenuSubTrigger>
//             <UserPlus />
//             <span>Submenu Trigger</span>
//           </DropdownMenuSubTrigger>
//           <DropdownMenuPortal>
//             <DropdownMenuSubContent>
//               <DropdownMenuItem>
//                 <Mail />
//                 <span>Subitem 1</span>
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <Users />
//                 <span>Subitem 2</span>
//               </DropdownMenuItem>
//             </DropdownMenuSubContent>
//           </DropdownMenuPortal>
//         </DropdownMenuSub>

//         <DropdownMenuSeparator />

//         <DropdownMenuGroup>
//           <DropdownMenuItem>Static link 1</DropdownMenuItem>
//           <DropdownMenuItem disabled>Static link 2</DropdownMenuItem>
//         </DropdownMenuGroup>
//       </DropdownMenuDemo>
//     </ul>
//   );
// }
