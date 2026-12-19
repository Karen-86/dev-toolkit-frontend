"use client";

import React, { useState, ReactNode, useEffect } from "react";
import { Tabs as UITabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

type ItemsProps = {
  label: string;
  value: string;
  content?: ReactNode;
};

type TabsProps = {
  className?: string;
  defaultValue?: string;
  items?: ItemsProps[];
};

export function Tabs({ className = "", items = [], defaultValue = "" }: TabsProps) {
  const [activeValue, setActiveValue] = useState(items[0]?.value || "");

  useEffect(() => {
    if (!defaultValue) return;
    setActiveValue(defaultValue);
  }, [defaultValue]);

  return (
    <UITabs value={activeValue} onValueChange={setActiveValue} className={`${className} `}>
      <ScrollArea >
        <TabsList className="w-full  gap-y-1 p-0 mb-3 justify-start bg-transparent">
          {items.map((item, index) => {
            return (
              <TabsTrigger
                key={index}
                value={item.value}
                className={`rounded-full cursor-pointer flex-0 !shadow-none text-gray-500  ${
                  activeValue === item.value ? "!bg-gray-100 text-black" : ""
                } leading-none px-4 py-2`}
              >
                {item.label}
              </TabsTrigger>
            );
          })}
        </TabsList>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      {items.map((item, index) => {
        return (
          <TabsContent key={index} value={item.value}>
            {item.content}
          </TabsContent>
        );
      })}
    </UITabs>
  );
}
