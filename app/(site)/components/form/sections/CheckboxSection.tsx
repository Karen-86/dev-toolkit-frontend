"use client";

import React, {  useState } from "react";
import { Checkbox } from "@/components/index";

export const CheckboxesSection = () => {
  const [isChecked, setIsChecked] = useState(true);

  return (
    <section>
      <div className="container">
        <h2 className="text-4xl">Checkboxes</h2>
        <br />
        <br />

        <Checkbox className="" />
        <br />
        <Checkbox label="Accept terms and conditions" />
        <br />
        <Checkbox
          label="Accept terms and conditions"
          variant="success"
          checked={isChecked}
          onCheckedChange={(checked) => setIsChecked(checked === true)}
        />
        <br />

        <Checkbox disabled={true} checked={true} label="Disabled Checkbox" />
      </div>
    </section>
  );
};
