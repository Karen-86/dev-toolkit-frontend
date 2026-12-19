"use client";

import React, { useEffect, useState } from "react";
import { Switch } from "@/components/index";

export const SwitchSection = () => {
  const [isChecked, setIsChecked] = useState(true);

  return (
    <section>
      <div className="container">
        <h2 className="text-4xl">Switches</h2>
        <br />
        <br />

        <Switch />
        <br />
        <Switch label="Label text here." />
        <br />
        <Switch
          label="Label text here."
          variant="success"
          checked={isChecked}
          onCheckedChange={(checked) => setIsChecked(checked)}
        />
        <br />
        <Switch label="Label text here." disabled={true} checked={true} />
        <br />
      </div>
    </section>
  );
};
