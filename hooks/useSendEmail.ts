import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { alert, successAlert, errorAlert, warningAlert } from "@/lib/utils/alert";

const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE
const TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

const useSendEmail = () => {
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = ({ form }: any) => {
    if (!SERVICE || !TEMPLATE || !PUBLIC_KEY) {
      warningAlert('Email service is not configured. Please try again later.')
      return
    } 

    setIsLoading(true);

    if (isEmailSent) {
      alert("Your message is already sent.");
      setIsLoading(false);
      return;
    }

    
    emailjs.sendForm(SERVICE, TEMPLATE, form, PUBLIC_KEY).then(
      (result) => {
        successAlert("Your message was successfully sent.");
        setIsEmailSent(true);

        setIsLoading(false);
      },
      (error) => {
        errorAlert("Something went wrong. Please try again.");
        setIsLoading(false);
      },
    );
  };

  return { sendEmail, isLoading, isEmailSent };
};

export default useSendEmail;
