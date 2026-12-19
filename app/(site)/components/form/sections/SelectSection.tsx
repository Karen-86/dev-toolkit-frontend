"use client";

import React, { useEffect, useState } from "react";
import { Select } from "@/components/index";

import LOCAL_DATA from "@/constants/localData";

import { getProducts } from "@/lib/api/products";

const { exampleImage } = LOCAL_DATA.images;
const { homeIcon } = LOCAL_DATA.svgs;

export const SelectSection = () => {
  type FetchedItemsProps = {
    id: number;
    title: string;
    thumbnailUrl: string;
  };

  const [fetchedItems, setFetchedItems] = useState([]);
  const [selectedValue, setSelectedValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);

    try {
      const { data } = await getProducts({ limit: "30" });

      if (!data) return;
      console.log(data, " =getProducts=");

      const filteredData = data.map((item: FetchedItemsProps, index: number) => ({
        id: item.id,
        label: item.title,
        value: item.title.toLowerCase().replace(/\s+/g, "-"),
        // code: '', // if country format
        startIcon: <img className="w-[16px]" src={exampleImage} alt="" />,
        endIcon: homeIcon,
      }));
      setFetchedItems(filteredData);
      setSelectedValue(filteredData[0].value);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className="select-section">
      <div className="container ">
        <h2 className="text-4xl">Select</h2>
        <br />

        <Select
          label="Select"
          items={fetchedItems}
          value={selectedValue}
          onChange={(item) => setSelectedValue(item.value.toString())}
          className=""
          triggerClassName={`custom-trigger max-w-[350px]`}
          contentClassName={`custom-content max-w-[350px]`}
        //   side="bottom"
          align="center"
        />
      </div>
    </section>
  );
};
