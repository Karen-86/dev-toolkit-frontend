"use client";

import React from "react";
import { Button } from "@/components/index";
import { alert, successAlert, warningAlert, errorAlert, promiseAlert } from "@/lib/utils/alert";

const Template = () => {
  return (
    <main className="pt-[200px]">
      <section className="">
        <div className="container">
          <h2 className="text-4xl">Toast</h2>
          <br />
          <br />

          <Button text="Show Toast" variant="outline" onClick={() => alert("Event has been created")} />
          <br />
          <br />

          <Button
            text="Success Alert"
            variant="outline"
            color="success"
            onClick={() => successAlert("Event has been created successfully.")}
          />
          <br />
          <br />

          <Button
            text="Warning Alert"
            color="warning"
            variant="outline"
            onClick={() => warningAlert("Something went wrong. Please try again.")}
          />
          <br />
          <br />

          <Button
            text="Error Alert"
            variant="destructive"
            onClick={() => errorAlert("Something went wrong. Please try again.")}
          />
          <br />
          <br />

          <Button
            text="Promise Alert"
            onClick={() =>
              promiseAlert(
                "Something went wrong. Please try again.",
                new Promise<any>((resolve, reject) => {
                  window.setTimeout(
                    () => resolve({ success: true, message: "Product found successfully.", data: "Product" }),
                    2000,
                  );
                  // window.setTimeout(() => reject({ message: "Product not found." }), 2000);
                }),
              )
            }
          />
        </div>
      </section>
    </main>
  );
};

export default Template;
