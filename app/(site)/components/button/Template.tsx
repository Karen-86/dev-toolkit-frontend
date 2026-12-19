import React from "react";
import { Button } from "@/components/index";
import { Loader2 } from "lucide-react";
import LOCAL_DATA from "@/constants/localData";

const { exampleImage } = LOCAL_DATA.images;
const { trashIcon } = LOCAL_DATA.svgs;

const Template = () => {
  return (
    <main className="button-page pt-[200px]">
      <section>
        <div className="container">
          <h2 className="text-4xl">Button</h2>
          <br />
          <br />
          <Button text="Button" />
          <br />
          <br />
          <Button text="Secondary" variant="secondary" />
          <br />
          <br />
          <Button text="Destructive" variant="destructive" />
          <br />
          <br />
          <Button text="Outline" variant="outline" />
          <br />
          <br />
          <Button text="Ghost" variant="ghost" />
          <br />
          <br />
          <Button icon={trashIcon} variant="secondary" />
          <br />
          <br />
          <div className="btn-group flex gap-2">
            <Button text="Small" variant="secondary" size="sm" />
            <Button text="Base" variant="secondary" size="default" />
            <Button text="Large" variant="secondary" size="lg" />
          </div>
          <br />
          <br />
          <div className="btn-group flex flex-wrap gap-2">
            <Button text="Button" variant="secondary" endIcon={trashIcon} />
            <Button text="Button" endIcon={trashIcon} />
            <Button text="Button" endIcon={<img className="w-[16px]" src={exampleImage} alt="" />} />
            <Button text="Button" startIcon={<Loader2 className="animate-spin" />} disabled={true} />
          </div>
          <br />
          <br />
          <Button text="Success" variant="success" />
          
          <br />
          <br />
          <Button text="Disable" disabled={true} />

          <br />
          <br />

          <br />
          <br />
        </div>
      </section>
    </main>
  );
};

export default Template;
