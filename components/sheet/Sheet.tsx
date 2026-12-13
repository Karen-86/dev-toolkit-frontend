"use client";

import {
  Sheet as UISheet,
  //   SheetClose,
  SheetContent,
  SheetDescription,
  //   SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ReactElement, ReactNode, useState } from "react";
import { Button } from "@/components/index";

type SheetProps = {
  contentClassName?: string;
  title?: string;
  description?: string;
  side?: "right" | "top" | "bottom" | "left" | undefined;
  trigger?: ReactElement;
  children?: ReactNode | ((closeSheet: () => void) => ReactNode);
};

export function Sheet({
  contentClassName = "",
  title = "",
  description = "",
  side = "right",
  trigger = undefined,
  children = null,
}: SheetProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeSheet = () => setIsOpen(false);

  return (
    <UISheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={trigger ? trigger : <Button variant="outline" text='Open'/>}/>
      <SheetContent className={`${contentClassName} `} side={side}>
        <SheetHeader className="text-left">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="sheet-body">{typeof children === "function" ? children(closeSheet) : children}</div>
        {/* <SheetFooter>
          <SheetClose asChild>
            <Button type="submit" size="sm">
              Button
            </Button>
          </SheetClose>
        </SheetFooter> */}
      </SheetContent>
    </UISheet>
  );
}
