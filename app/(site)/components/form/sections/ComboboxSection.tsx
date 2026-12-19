"use client";

import React, { useEffect, useState } from "react";
import { Combobox, ComboboxPopup, ComboboxBasic, ComboboxMultiple } from "@/components/index";
import type { SelectItemPopupType } from "@/components/comboboxes/ComboboxPopup";
import type { SelectItemBasicType } from "@/components/comboboxes/ComboboxBasic";
import type { SelectItemMultipleType } from "@/components/comboboxes/ComboboxMultiple";
import { valueSlugify } from "@/components/comboboxes/ComboboxMultiple";

import LOCAL_DATA from "@/constants/localData";

import { getProducts } from "@/lib/api/products";

const { exampleImage } = LOCAL_DATA.images;
const { homeIcon } = LOCAL_DATA.svgs;

export const ComboboxSection = () => {
  type FetchedItemsProps = {
    id: number;
    title: string;
    thumbnailUrl: string;
  };

  const [fetchedItems, setFetchedItems] = useState([]);
  const [selectedValue, setSelectedValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [selectedItemPopup, setSelectedItemPopup] = useState<SelectItemPopupType | null>(null); // null added because controlled component's value can't be undefined
  const [selectedItemBasic, setSelectedItemBasic] = useState<SelectItemBasicType | null>(null); // null added because controlled component's value can't be undefined

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const {data} = await getProducts({ limit: "30" });

        if (!data) return;
        console.log(data, " =getProducts=");

        const formattedData = data.map((item: FetchedItemsProps, index: number) => ({
          id: item.id,
          label: item.title,
          value: item.title.toLowerCase().replace(/\s+/g, "-"),
          // code: '', // if country format
          startIcon: <img className="w-[16px]" src={exampleImage} alt="" />,
          endIcon: homeIcon,
        }));

        setFetchedItems(formattedData);

        // for old version of Combobox
        setSelectedValue(formattedData[0].value);

        // for new version of Combobox
        setSelectedItemPopup(formattedData[0]);
        setSelectedItemBasic(formattedData[0]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // const callback = (item: object) => {
  //   console.log(item);
  // };

  return (
    <section className="combobox-section">
      <div className="container ">
        <h2 className="text-4xl flex items-center">Combobox (Select Search)</h2>
        <br />

        <Combobox
          items={fetchedItems}
          value={selectedValue}
          label="Combobox Popup"
          onChange={(item) => {
            setSelectedValue(item.value.toString());
            console.log(item);
          }}
          className="max-w-[350px] mb-1"
          triggerClassName={`custom-trigger`}
          contentClassName={`custom-content`}
          // allowSearch={false}
          // side="right"
          // align="start"
        />
        <div className="text-xs text-yellow-400">older shadcn version build with Popover and Command</div>
        <br />
        <br />

        <ComboboxPopup
          items={fetchedItems}
          value={selectedItemPopup}
          label="Combobox Popup"
          placeholder="Search"
          className="max-w-[350px]"
          onChange={(item: SelectItemPopupType) => {
            setSelectedItemPopup(item);
            console.log(item);
          }}
          allowSearch={true}
          // side="right"
          // align="start"
        />
        <div className="text-xs text-green-500">newer shadcn version</div>
        <br />
        <br />

        <ComboboxBasic
          items={fetchedItems}
          value={selectedItemBasic}
          label="Combobox Basic"
          placeholder="Search"
          className="max-w-[350px]"
          contentClassName="w-full max-w-[350px]"
          onChange={(item: SelectItemBasicType) => {
            setSelectedItemBasic(item);
            console.log(item);
          }}
          // side="right"
          // align="start"
        />
        <div className="text-xs text-green-500">newer shadcn version</div>
        <br />
        <br />

        <ComboboxMultipleBlock />
      </div>
    </section>
  );
};

const ComboboxMultipleBlock = () => {
  const [items, setItems] = useState<SelectItemMultipleType[]>([]);
  const [selectedItemValues, setSelectedItemValues] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1000));

        const data = {
          options: [
            { id: 1, title: "badge 1" },
            { id: 2, title: "badge 2" },
            { id: 3, title: "badge 3" },
            { id: 4, title: "badge 4" },
            { id: 5, title: "badge 5" },
          ],
        };

        const formattedOptions = data.options.map((item: any, index: number) => ({
          id: item.id,
          label: item.title,
          value: valueSlugify(item.title),
          // code: '', // if country format
          startIcon: <img className="w-[16px]" src={exampleImage} alt="" />,
          endIcon: homeIcon,
        }));

        setItems(formattedOptions);
        setSelectedItemValues([formattedOptions[0].value, formattedOptions[1].value]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <ComboboxMultiple
        items={items}
        value={selectedItemValues}
        label="Combobox Multiple"
        placeholder="Select"
        className="max-w-[350px]"
        contentClassName=""
        onChange={({ values, items }) => {
          setSelectedItemValues(values);
          setItems(items)
        }}

        editable={true}
        // allowSearch={false}
        // side="right"
        // align="start"
      />
      <div className="text-xs text-green-500">newer shadcn version</div>
    </div>
  );
};
