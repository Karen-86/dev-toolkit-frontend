"use client";
import { Mail, Plus } from "lucide-react";
import LOCAL_DATA from "@/constants/localData";
import React, { useState, ReactElement, useEffect } from "react";
import { DropdownMenu, DropdownMenuCheckboxes, Button } from "@/components/index";
import { ChevronDown } from "lucide-react";

const { homeIcon } = LOCAL_DATA.svgs;
const { exampleImage } = LOCAL_DATA.images;

const DropdownMenuSection = () => {
  const data = [
    { name: "item 1", isSelected: true, startIcon: <Mail />, shortcut: "⇧⌘P", id: "1" },
    {
      name: "item 2",
      isSelected: false,
      shortcut: "⇧⌘P",
      disabled: true,
      id: "2",
    },
    {
      name: "item 3",
      isSelected: false,
      startIcon: <img className="w-[16px]" src={exampleImage} alt="" />,
      endIcon: <Plus />,
      disabled: false,
      id: "3",
    },
    { name: "item 4", isSelected: false, startIcon: homeIcon, shortcut: "⇧⌘P", id: "4" },
  ];

  const [items, setItems] = useState(data);

  return (
    <section className="dropdown-menu-demo-section">
      <div className="container">
        <h2 className="text-4xl">Dropdown Menu Demo</h2>
        <br />
        <DropdownMenu
          items={items}
          onItemClick={(item) => {
            setItems((prev) => prev.map((prevItem) => ({ ...prevItem, isSelected: prevItem.id === item.id })));
          }}
          title="My Account"
          triggerClassName={`dropdown-menu-demo-trigger-custom`}
          contentClassName={`dropdown-menu-demo-content-custom`}
          trigger={<Button text="Open" endIcon={<ChevronDown />} />}
        />
      </div>
    </section>
  );
};

const DropdownMenuCheckboxesSection = () => {
  const data = [
    { name: "item 1", isChecked: false, startIcon: <Mail />, id: "1" },
    { name: "item 2", isChecked: true, disabled: false, id: "2" },
    {
      name: "item 3",
      isChecked: false,
      startIcon: <img className="w-[16px]" src={exampleImage} alt="" />,
      endIcon: <Plus />,
      disabled: true,
      id: "3",
    },
    { name: "item 4", isChecked: true, startIcon: homeIcon, disabled: false, id: "4" },
  ];

  const [items, setItems] = useState(data);

  return (
    <section className="dropdown-menu-checkboxes-section">
      <div className="container ">
        <h2 className="text-4xl">Dropdown Menu Checkboxes</h2>
        <br />

        <DropdownMenuCheckboxes
          items={items}
          onCheckedChange={({ isChecked, item }) => {

            // multiple
            setItems((prev) =>
              prev.map((tempItem) => (tempItem.id === item.id ? { ...tempItem, isChecked } : tempItem)),
            );

            // single
            // setItems((prev) =>
            //   prev.map((tempItem) => ({
            //     ...tempItem,
            //     isChecked: tempItem.id === item.id ? isChecked : false,
            //   })),
            // );
          }}
          triggerClassName={`dropdown-menu-demo-trigger-custom`}
          contentClassName={`dropdown-menu-demo-content-custom`}
          trigger={<Button text="Open" endIcon={<ChevronDown />} />}
          side="right"
          align="end"
        />
      </div>
    </section>
  );
};

const Template = () => {
  return (
    <main className="pt-[200px]">
      <DropdownMenuSection />
      <hr />
      <DropdownMenuCheckboxesSection />
    </main>
  );
};

export default Template;
