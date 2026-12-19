"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Textarea,
  Combobox,
  DatePicker,
} from "@/components/index";
import { COUNTRIES, STATUSES } from "@/constants/index";
import useSendEmail from "@/hooks/useSendEmail";

import { validateContact, validateComplexForm } from "./validation";
import Joi, { ValidationResult } from "joi";
import { ContactData, ComplexFormData } from "./types";

import { Loader2 } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const Template = () => {
  return (
    <main className="pt-[200px]">
      <NativeValidationSection />
      <hr />
      <JoiValidationSection />
      <hr />
      <ComplexJoiValidationSection />
      <hr />
      <ComplexJoiValidationWithEmailjsSection />
    </main>
  );
};

const NativeValidationSection = () => {
  const [state, setState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };

  useEffect(() => {
    console.log(state);
  }, [state]);

  return (
    <section>
      <div className="container">
        <h2 className="text-4xl">Native HTML form validation</h2>
        <br />
        <br />
        <form onSubmit={onSubmit} className="max-w-[350px]">
          <Input
            required={true}
            minLength={3}
            label="Name*"
            placeholder="Name"
            className="mb-[1.5rem]"
            name="name"
            type="text"
            value={state.name}
            onChange={handleOnChange}
          />

          <Input
            required={true}
            label="Email*"
            placeholder="Email"
            className="mb-[1.5rem]"
            name="email"
            type="email"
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

          <Button type="submit" text="Submit" variant="outline" className="ml-auto flex" />
        </form>
      </div>
    </section>
  );
};

const JoiValidationSection = () => {
  const [state, setState] = useState<ContactData>({
    name: "",
    email: "",
    message: "",
  });
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [result, setResult] = useState<ValidationResult>();
  const [errorMessages, setErrorMessages] = useState<Record<string, string>>({});

  useEffect(() => {
    console.log(state);
  }, [state]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = validateContact(state);
    if (!error) {
      console.log("Submit");
      alert("Form submitted successfully!");
    }
    if (!error) return;
    setWasSubmitted(true);
  };

  useEffect(() => setResult(validateContact(state)), [state]);

  useEffect(() => {
    if (!wasSubmitted) return;
    const errors: Record<string, string> = {};
    result?.error?.details.forEach((item) => {
      if (errors[item.path[0]]) return;
      errors[item.path[0]] = item.message;
    });
    setErrorMessages(errors);
  }, [result, wasSubmitted]);

  return (
    <section id="joi-validation">
      <div className="container">
        <h2 className="text-4xl">Joi Validation</h2>
        <br />
        <br />

        <form className="max-w-[350px]" onSubmit={onSubmit} noValidate>
          <Input
            label={
              <div>
                Name <span className="text-red-600">*</span>
              </div>
            }
            placeholder="Name"
            className="mb-[1.5rem]"
            name="name"
            type="text"
            value={state.name}
            onChange={onChange}
            errorMessage={errorMessages.name}
            inputClassName={errorMessages.name ? "is-invalid" : "is-valid"}
          />

          <Input
            label={
              <div>
                Email <span className="text-red-600">*</span>{" "}
              </div>
            }
            placeholder="Email"
            className="mb-[1.5rem]"
            name="email"
            type="email"
            value={state.email}
            onChange={onChange}
            errorMessage={errorMessages.email}
            inputClassName={errorMessages.email ? "is-invalid" : "is-valid"}
          />
          <Textarea
            label={
              <div>
                Message <span className="text-red-600">*</span>
              </div>
            }
            placeholder="Email"
            className="mb-[1.5rem]"
            name="message"
            type="text"
            value={state.message}
            onChange={onChange}
            errorMessage={errorMessages.message}
            inputClassName={errorMessages.message ? "is-invalid" : "is-valid"}
          />
          <Button type="submit" text="Submit" variant="outline" className="ml-auto flex" />
        </form>
      </div>
    </section>
  );
};

const ComplexJoiValidationSection = () => {
  const [state, setState] = useState<ComplexFormData>({
    name: "",
    email: "",
    message: "",
    date: undefined, // new Date().toString(),
    country: "",
    status: "inactive",
  });
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [result, setResult] = useState<ValidationResult>();
  const [errorMessages, setErrorMessages] = useState<Record<string, string>>({});

  useEffect(() => {
    console.log(state);
  }, [state]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = validateComplexForm(state);
    if (!error) {
      console.log("Submit");
      alert("Form submitted successfully!");
    }
    if (!error) return;
    setWasSubmitted(true);
  };

  const handleSelectChange = (name = "", value = "") => {
    setState((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => setResult(validateComplexForm(state)), [state]);

  useEffect(() => {
    if (!wasSubmitted) return;
    const errors: Record<string, string> = {};
    result?.error?.details.forEach((item) => {
      if (errors[item.path[0]]) return;
      errors[item.path[0]] = item.message;
    });
    setErrorMessages(errors);
  }, [result, wasSubmitted]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // delete after some time
  // const [countries] = useState([
  //   // keep using useState for options to avoid default selected value not changing issue
  //   { label: "Canada", value: "Canada", isSelected: state.country == "Canada" },
  //   { label: "France", value: "France", isSelected: state.country == "France" },
  //   { label: "USA", value: "USA", isSelected: state.country == "USA" },
  //   { label: "Mexico", value: "Mexico", isSelected: state.country == "Mexico" },
  // ]);

  // delete after some time
  // const [statuses] = useState([
  //   // keep using useState for options to avoid default selected value not changing issue
  //   { value: "active", label: "active", isSelected: state.status == "active" },
  //   { value: "inactive", label: "inactive", isSelected: state.status == "inactive" },
  //   { value: "pending", label: "pending", isSelected: state.status == "pending" },
  // ]);

  return (
    <section id="joi-validation">
      <div className="container">
        <h2 className="text-4xl">Complex Joi Validation</h2>
        <br />
        <br />

        <form onSubmit={onSubmit} noValidate>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 items-start gap-x-5">
            <Input
              label="Name*"
              placeholder="Name"
              className="mb-[1.5rem]"
              name="name"
              type="text"
              value={state.name}
              onChange={handleInputChange}
              errorMessage={errorMessages.name}
              inputClassName={errorMessages.name ? "is-invalid" : "is-valid"}
            />

            <Input
              label="Email*"
              placeholder="Email"
              className="mb-[1.5rem]"
              name="email"
              type="email"
              value={state.email}
              onChange={handleInputChange}
              errorMessage={errorMessages.email}
              inputClassName={errorMessages.email ? "is-invalid" : "is-valid"}
            />

            <DatePicker
              value={state.date}
              onSelect={(item) => handleSelectChange("date", item)}
              label="Date Picker*"
              className="mb-[1.5rem]"
              // side="right"
              align="end"
              errorMessage={errorMessages.date}
            />

            {/* delete after some time */}
            {/* <Combobox
              label="Country*"
              placeholder="Country"
              defaultItems={countries}
              callback={(item: any) => callback("country", item.value)}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.country}
              // side="right"
              // align="start"
            /> */}

            <Combobox
              items={COUNTRIES}
              value={selectedCountry}
              label="Country*"
              placeholder="Country"
              onChange={(item) => {
                setSelectedCountry(item.value.toString());
                handleSelectChange("country", item.value.toString());
              }}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.country}
            />

            {/* delete after some time */}
            {/* <Combobox
              allowSearch={false}
              label="Status*"
              placeholder="Status"
              defaultItems={statuses}
              callback={(item: any) => callback("status", item.value)}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.status}
              // side="right"
              // align="start"
            /> */}

            <Combobox
              items={STATUSES}
              value={selectedStatus}
              label="Status*"
              placeholder="Status"
              onChange={(item) => {
                setSelectedStatus(item.value.toString());
                handleSelectChange("status", item.value.toString());
              }}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.status}
            />

            <Textarea
              label="Message*"
              placeholder="Message"
              className="mb-[1.5rem] col-span-full"
              name="message"
              type="text"
              value={state.message}
              onChange={handleInputChange}
              errorMessage={errorMessages.message}
              inputClassName={errorMessages.message ? "is-invalid" : "is-valid"}
            />
          </div>
          <Button type='submit' text="Submit" variant="outline" className="ml-auto flex" />
        </form>
      </div>
    </section>
  );
};

const ComplexJoiValidationWithEmailjsSection = () => {
  const [state, setState] = useState({
    name: "",
    email: "",
    message: "",
    date: undefined, // new Date().toString(),
    country: "",
    status: "inactive",
  });
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [result, setResult] = useState<ValidationResult>();
  const [errorMessages, setErrorMessages] = useState<Record<string, string>>({});
  // const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    console.log(state);
  }, [state]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = validateComplexForm(state);
    if (!error) {
      console.log("Submit");
      const init = () => {
        const form = e.target as any;

        const name = form.name?.value?.trim();
        const email = form.email?.value?.trim();
        const message = form.message?.value?.trim();
        const date = form.date?.value?.trim();
        const country = form.country?.value?.trim();
        const status = form.status?.value?.trim();

        const image = form.image?.defaultValue;

        const CONTENT =
          (name ? `<p><strong>Name</strong>: ${name}</p>` : "") +
          (email ? `<p><strong>email</strong>: ${email}</p>` : "") +
          (message ? `<p><strong>Message</strong>: ${message}</p>` : "") +
          (date ? `<p><strong>Date</strong>: ${date}</p>` : "") +
          (country ? `<p><strong>Country</strong>: ${country}</p>` : "") +
          (status ? `<p><strong>Status</strong>: ${status}</p>` : "") +
          (image ? `<img src="${image}" width='200' style="height:auto;"  />` : "");
        form.CONTENT.value = CONTENT;

        sendEmail({ form });
      };
      init();
    }
    if (!error) return;
    setWasSubmitted(true);
  };

  const handleSelectChange = (name = "", value = "") => {
    setState((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => setResult(validateComplexForm(state)), [state]);

  useEffect(() => {
    if (!wasSubmitted) return;
    const errors: Record<string, string> = {};
    result?.error?.details.forEach((item) => {
      if (errors[item.path[0]]) return;
      errors[item.path[0]] = item.message;
    });
    setErrorMessages(errors);
  }, [result, wasSubmitted]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // delete after some time
  // const [countries] = useState([
  //   // keep using useState for options to avoid default selected value not changing issue
  //   { label: "Canada", value: "Canada", isSelected: state.country == "Canada" },
  //   { label: "France", value: "France", isSelected: state.country == "France" },
  //   { label: "USA", value: "USA", isSelected: state.country == "USA" },
  //   { label: "Mexico", value: "Mexico", isSelected: state.country == "Mexico" },
  // ]);

  // delete after some time
  // const [statuses] = useState([
  //   // keep using useState for options to avoid default selected value not changing issue
  //   { value: "active", label: "active", isSelected: state.status == "active" },
  //   { value: "inactive", label: "inactive", isSelected: state.status == "inactive" },
  //   { value: "pending", label: "pending", isSelected: state.status == "pending" },
  // ]);

  // const { sendEmail } = useGlobalContext();
  const { sendEmail, isLoading } = useSendEmail();

  return (
    <section id="joi-validation">
      <div className="container">
        <h2 className="text-4xl">Complex Joi Validation with EmailJS</h2>
        <br />
        <br />

        <form onSubmit={onSubmit} noValidate>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 items-start gap-x-5">
            <Input
              label="Name*"
              placeholder="Name"
              className="mb-[1.5rem]"
              name="name"
              type="text"
              value={state.name}
              onChange={handleInputChange}
              errorMessage={errorMessages.name}
              inputClassName={errorMessages.name ? "is-invalid" : "is-valid"}
            />

            <Input
              label="Email*"
              placeholder="Email"
              className="mb-[1.5rem]"
              name="email"
              type="email"
              value={state.email}
              onChange={handleInputChange}
              errorMessage={errorMessages.email}
              inputClassName={errorMessages.email ? "is-invalid" : "is-valid"}
            />

            <DatePicker
              value={state.date}
              onSelect={(item) => handleSelectChange("date", item)}
              label="Date Picker*"
              className="mb-[1.5rem]"
              // side="right"
              align="end"
              errorMessage={errorMessages.date}
            />
            <input name="date" type="text" defaultValue={state.date} className="hidden" />

            {/*   delete after some time */}
            {/* <Combobox
              label="Country*"
              placeholder="Country"
              defaultItems={countries}
              callback={(item: any) => callback("country", item.value)}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.country}
              // side="right"
              // align="start"
            /> */}

            <Combobox
              items={COUNTRIES}
              value={selectedCountry}
              label="Country*"
              placeholder="Country"
              onChange={(item) => {
                setSelectedCountry(item.value.toString());
                handleSelectChange("country", item.value.toString());
              }}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.country}
            />
            <input name="country" type="text" defaultValue={state.country} className="hidden" />

            {/*  delete after some time */}
            {/* <Combobox
              allowSearch={false}
              label="Status*"
              placeholder="Status"
              defaultItems={statuses}
              callback={(item: any) => callback("status", item.value)}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.status}
              // side="right"
              // align="start"
            /> */}

            <Combobox
              items={STATUSES}
              value={selectedStatus}
              label="Status*"
              placeholder="Status"
              onChange={(item) => {
                setSelectedStatus(item.value.toString());
                handleSelectChange("status", item.value.toString());
              }}
              className="mb-[1.5rem]"
              triggerClassName={`custom-trigger`}
              contentClassName={`custom-content`}
              errorMessage={errorMessages.status}
            />
            <input name="status" type="text" defaultValue={state.status} className="hidden" />

            <Textarea
              label="Message*"
              placeholder="Message"
              className="mb-[1.5rem] col-span-full"
              name="message"
              type="text"
              value={state.message}
              onChange={handleInputChange}
              errorMessage={errorMessages.message}
              inputClassName={errorMessages.message ? "is-invalid" : "is-valid"}
            />
            <input type="text" name="image" defaultValue={`${siteUrl}/assets/images/logo.png`} className="hidden" />
            <input type="text" name="CONTENT" className="hidden" />
            <input type="text" name="to_email" defaultValue={process.env.NEXT_PUBLIC_TO_EMAIL} className="hidden" />
          </div>
          <Button
            startIcon={isLoading ? <Loader2 className="animate-spin" /> : undefined}
            disabled={isLoading}
            text="Submit"
            type="submit"
            variant="outline"
            className="ml-auto flex"
          />
        </form>
      </div>
    </section>
  );
};

export default Template;
