"use client";

import React, { useEffect, useState } from "react";
import { Input, Textarea } from "@/components/index";

export const InputSection = () => {
  const [state, setState] = useState({
    name: "",
    email: "",
    message: "",
    picture: "",
  });

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    console.log(state);
  }, [state]);

  return (
    <section>
      <div className="container">
        <h2 className="text-4xl">Fields</h2>
        <br />
        <br />
        <div className="max-w-[350px]">
          <Input
            required={true}
            label="Name"
            placeholder="Name"
            className="mb-[1.5rem]"
            name="name"
            type="text"
            value={state.name}
            onChange={handleOnChange}
          />

          <Input
            required={true}
            label="Email"
            placeholder="Email"
            className="mb-[1.5rem]"
            name="email"
            type="text"
            value={state.email}
            onChange={handleOnChange}
          />

          <Textarea
            label="Message"
            className="mb-[1.5rem]"
            placeholder="Message"
            name="message"
            type="text"
            value={state.message}
            onChange={handleOnChange}
          />

          <Input label="Picture" className="mb-[1.5rem]" name="picture" type="file" onChange={handleOnChange} />
        </div>
      </div>
    </section>
  );
};
