import Joi, { ValidationResult } from "joi";

import { ContactData, ComplexFormData } from "./types";

export const validateContact = (obj: ContactData): ValidationResult<ContactData> => {
  const contactSchema = Joi.object({
    name: Joi.string().min(3).label("Name").required(),
    email: Joi.string()
      .min(3)
      .label("Email")
      .email({ tlds: { allow: false } })
      .required(),
    // message:  Joi.string().min(15).label("Message").allow('').optional(),
    message: Joi.string().min(15).label("Message"),
  }).options({ abortEarly: false });
  return contactSchema.validate(obj);
};

export const validateComplexForm = (obj: ComplexFormData): ValidationResult<ComplexFormData> => {
  const contactSchema = Joi.object({
    name: Joi.string().min(3).label("Name").required(),
    email: Joi.string()
      .min(3)
      .label("Email")
      .email({ tlds: { allow: false } })
      .required(),
    // message:  Joi.string().min(15).label("Message").allow('').optional(),
    message: Joi.string().min(15).label("Message").required(),
    date: Joi.date().label("Date").required(),
    country: Joi.string().label("Country").required(),
    status: Joi.string().label("Status").required(),
  }).options({ abortEarly: false });
  return contactSchema.validate(obj);
};
