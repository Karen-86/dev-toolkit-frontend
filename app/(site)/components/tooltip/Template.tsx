import React from "react";
import type { Metadata } from "next";
import { Tooltip, Button } from "@/components/index";

export const metadata: Metadata = {
  title: "Tooltip",
  description: "description for tooltip page",
};

const Template = async () => {
  return (
    <main className="pt-[200px]">
      <section className="">
        <div className="container">
          <h2 className="text-4xl">Tooltip</h2>
          <br />
          <br />
          <Tooltip
            trigger={<Button text="trigger" variant="outline"/>}
            content={<div>content here</div>}
          />
          <br />
          <br />

          <Tooltip contentClassName="flex-wrap" trigger={<Button text="trigger" variant="outline" />}>
            <div className="py-2 leading-[1.6]">

            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam placeat eius provident ut, dolore,
            repellat esse qui atque tenetur eaque nam itaque deleniti dignissimos quo? Quia esse accusamus
            repellendus quam. 
            </div>
            <br />
            <Button text="Button" variant="secondary" />
          </Tooltip>
        </div>
      </section>
    </main>
  );
};

export default Template;
