"use client";

import React, { useEffect, useState } from "react";
import { CommandPopover, CommandDialog } from "@/components/index";
import { navLinks } from "@/components/header/Navbar";

import { useRouter } from "next/navigation";

export const SearchSection = () => {
  type ItemsProps = {
    label: string;
    value: string;
    isSelected?: boolean;
    startIcon?: React.ReactElement;
    endIcon?: React.ReactElement;
  };

  const [filteredLinks, setFilteredLinks] = useState<ItemsProps[]>([]);
  const router = useRouter();

  useEffect(() => {
    const filtered = navLinks.map((item) => {
      return { label: item.title, value: item.href };
    });
    setFilteredLinks(filtered);
  }, []);

  const handleSelectChange = (item: { value: string }) => {
    router.push(item.value as string);
    console.log(item.value);
  };

  return (
    <section className="combobox-section">
      <div className="container ">
        <h2 className="text-4xl">Search (Popover, Command, Dialog)</h2>
        <br />
        <CommandPopover
          items={filteredLinks}
          onSelect={handleSelectChange}
          label="Command:"
          className="max-w-[350px]"
        />
        <br />
        <br />
        <CommandDialog
          items={filteredLinks}
          onSelect={handleSelectChange}
          label="Dialog:"
          className="max-w-[350px]"
        />
      </div>
    </section>
  );
};
