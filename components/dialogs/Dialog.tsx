"use client";

import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog as UIDialog,
  //   DialogClose,
  DialogContent,
  DialogDescription,
  //   DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type DialogProps = {
  contentClassName?: string;
  trigger?: React.ReactElement;
  title?: string;
  description?: string;
  children?: ReactNode | ((closeDialog: () => void) => ReactNode);
};

export function Dialog({
  contentClassName = "",
  trigger = undefined,
  title = "",
  description = "",
  children = null,
}: DialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeDialog = () => setIsOpen(false);
  return (
    <UIDialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger render={trigger || <Button variant="outline">Open Dialog</Button>}></DialogTrigger>
      <DialogContent className={`${contentClassName} sm:max-w-[425px]`}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="dialog-body">{typeof children === "function" ? children(closeDialog) : children}</div>
        {/* <DialogFooter>
          <DialogClose asChild>
            <Button type="submit">Save changes</Button>
          </DialogClose>
        </DialogFooter> */}
      </DialogContent>
    </UIDialog>
  );
}
