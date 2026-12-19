"use client";

import React from "react";
import { Dialog, Button } from "@/components/index";

const Template = () => {
  return (
    <main className="pt-[200px]">
      <section className="">
        <div className="container">
          <h2 className="text-4xl">Dialog</h2>
          <br />
          <br />
          <Dialog title="Title" description="Description" />
          <br />
          <br />

          <Dialog trigger={<Button text="Open dialog with children" variant="outline" />}>
            {(closeDialog) => (
              <div>
                <h2 className="text-2xl">Title</h2>
                <p>Dialog discription</p>
                <br />
                <Button className="ml-auto flex" onClick={closeDialog} text="Close" variant="outline" />
              </div>
            )}
          </Dialog>
          <br />
          <br />

          <Dialog
            contentClassName="min-h-[400px]"
            trigger={<Button text="Open dialog with nested Dialog children" variant="outline" />}
          >
            <Dialog title="Title" description="Nested Dialog description"></Dialog>
          </Dialog>
        </div>
      </section>
    </main>
  );
};

export default Template;
