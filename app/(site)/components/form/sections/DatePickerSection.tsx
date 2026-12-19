"use client";

import React, { useEffect, useState } from "react";
import { DatePicker } from "@/components/index";

export const DatePickerSection = () => {
  const handleSelectChange = (item: string) => {
    console.log(item);
  };

  return (
    <section>
      <div className="container">
        <h2 className="text-4xl">Date Picker</h2>
        <br />
        <br />
        <DatePicker
          className="max-w-[350px]"
          label="Date Picker"
          onSelect={handleSelectChange}
          // side="right"
          // align="start"
        />

      </div>
    </section>
  );
};
