"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Drawer as UIDrawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

type DrawerProps = {
  triggerClassName?: string;
  contentClassName?: string;
};

export function Drawer({ triggerClassName = "", contentClassName = "" }: DrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <UIDrawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger
        render={<Button variant="outline">Open Drawer</Button>}
        className={`${triggerClassName}`}
      ></DrawerTrigger>
      <DrawerContent className={`${contentClassName}`}>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>title</DrawerTitle>
            <DrawerDescription>Description.</DrawerDescription>
          </DrawerHeader>
          <div className="">content</div>
          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose render={<Button variant="outline">Cancel</Button>}></DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </UIDrawer>
  );
}
