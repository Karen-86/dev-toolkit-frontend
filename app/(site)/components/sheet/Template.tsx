import React from "react";
import { Sheet, Button } from "@/components/index";

const page = () => {
  return (
    <main className="pt-[200px]">
      <section className="">
        <div className="container">
          <h2 className="text-4xl">Sheet</h2>
          <br />
          <br />
          <Sheet title="Title" description="Sheet description.">
            <div className="px-4 text-sm leading-[1.8]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis aperiam dicta necessitatibus
              incidunt qui veritatis sequi vel eos saepe obcaecati hic soluta officia, maxime blanditiis
              exercitationem quaerat, neque totam reiciendis enim dolorem. Repellendus nesciunt commodi et
              possimus eius officia maxime id sequi, quis dignissimos nostrum dolorum. Suscipit aspernatur
              voluptatibus doloremque voluptatum autem.
            </div>
          </Sheet>
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />

          <div className="sheet-group flex items-center gap-2">
            <Sheet side="top" trigger={<Button variant="outline" text='Top' />} />
            <Sheet side="right" trigger={<Button variant="outline" text='Right' />} />
            <Sheet side="bottom" trigger={<Button variant="outline" text='Bottom' />} />
            <Sheet side="left" trigger={<Button variant="outline" text='Left' />} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default page;
