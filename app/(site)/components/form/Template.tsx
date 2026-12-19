"use client";

import React, { useEffect, useState } from "react";

import {
  InputSection,
  DatePickerSection,
  SelectSection,
  ComboboxSection,
  SearchSection,
  CheckboxesSection,
  SwitchSection,
} from "./sections/index";

const Template = () => {
  return (
    <main className="pt-[200px]">
      <InputSection />
      <hr />
      <DatePickerSection />
      <hr />
      <SelectSection />
      <hr />
      <ComboboxSection />
      <hr />
      <SearchSection />
      <hr />
      <CheckboxesSection />
      <hr />
      <SwitchSection />
    </main>
  );
};

export default Template;
