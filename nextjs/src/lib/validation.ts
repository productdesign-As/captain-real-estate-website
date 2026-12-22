/** Checks shared by every form. Run the same checks again on the server. */

export const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

export const isFilled = (value: string) => value.trim() !== "";

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const isSlug = (value: string) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value);

export interface Rule {
  /** The field's name attribute. */
  field: string;
  message: string;
  test: (data: FormData) => boolean;
}

export const required = (field: string, message: string): Rule => ({
  field,
  message,
  test: (data) => isFilled(text(data, field)),
});

export const email = (field: string, message: string): Rule => ({
  field,
  message,
  test: (data) => isEmail(text(data, field)),
});

export const contactRules: Rule[] = [
  required("first", "Enter your first name."),
  required("last", "Enter your last name."),
  email("email", "Enter a full email address, like name@company.ca."),
  required("consent", "Tick this box so we can reply to your inquiry."),
];

export const registrationRules: Rule[] = [
  required("first", "Enter your first name."),
  required("last", "Enter your last name."),
  email("email", "Enter a full email address, like name@company.ca."),
  required("who", "Choose whether you are a broker or a buyer."),
  required("consent", "Tick this box so the sales team can reply."),
];

export const brokerLogInRules: Rule[] = [
  email("email", "Enter the email address you use for the portal."),
  required("password", "Enter your password."),
];

export const staffLogInRules: Rule[] = [
  email("email", "Enter your Captain email address."),
  required("password", "Enter your password."),
];
