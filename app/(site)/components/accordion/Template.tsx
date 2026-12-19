import React from "react";
import { Accordion } from "@/components/index";
import LOCAL_DATA from "@/constants/localData";


const { exampleImage } = LOCAL_DATA.images;

const items = [
  {
    trigger: "trigger 1",
    content: "lorem ipsum dolor samet",
  },
  {
    trigger: "trigger 2",
    content: "lorem ipsum dolor samet",
  },
  {
    trigger: "trigger 3",
    content: "lorem ipsum dolor samet",
  },
  {
    trigger: "trigger 4",
    content: "lorem ipsum dolor samet",
  },
  {
    trigger: "trigger 5",
    content: (
      <div>
        <h2 className="text-2xl">Title</h2>
        <p>React Node content</p>
        <img width={100} src={exampleImage} alt="" />
      </div>
    ),
  },
];

const Template = () => {
  return (
    <main className="accorion-page  pt-[200px]">
      <section>
        <div className="container">
          <h2 className="text-4xl">Accordion</h2>
          <br />
          <br />
          <strong>Single:</strong>
          <Accordion className="accordion-demo-custom max-w-[600px]" items={items} />
          <br />
          <br />
          <br />
          <strong>Multiple:</strong>
          <Accordion multiple={true} className="accordion-demo-custom max-w-[600px]" items={items} />
        </div>
      </section>
    </main>
  );
};

export default Template;
