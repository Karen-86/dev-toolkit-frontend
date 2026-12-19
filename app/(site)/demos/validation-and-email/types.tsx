export type ContactData = { name: string; email: string; message: string };
export type ComplexFormData = {
  name: string;
  email: string;
  message: string;
  date: Date | undefined;
  country: string;
  status: string;
};
