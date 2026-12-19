import React, { ReactElement, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type TooltipoProps = {
  contentClassName?: string;
  trigger?: ReactElement;
  children?: ReactNode;
  content?: ReactNode;
  side?: "top" | "right" | "bottom" | "left" | undefined;
  align?: "center" | "start" | "end" | undefined;
};

export function Tooltip({
  contentClassName = "",
  trigger = undefined,
  children = null,
  content = null,
  side = "top",
  align = "center",
}: TooltipoProps) {
  return (
    <TooltipProvider delay={100} >
      <UITooltip >
        <TooltipTrigger render={trigger ?? <Button variant="outline">Hover</Button>}></TooltipTrigger>
        <TooltipContent
        
          side={side}
          align={align}
          className={`${contentClassName} max-w-sm`}
        >
          {children || content || "Empty"}
        </TooltipContent>
      </UITooltip>
    </TooltipProvider>
  );
}
