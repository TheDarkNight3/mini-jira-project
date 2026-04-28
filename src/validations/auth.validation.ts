import validator from "validator";

export const validateSignup = (data: {
  name?: string;
  email?: string;
  password?: string;
}) => {
  const errors: string[] = [];

  if (!data.name || validator.isEmpty(data.name.trim())) {
    errors.push("Name is required");
  }

  if (!data.email || !validator.isEmail(data.email)) {
    errors.push("Valid email is required");
  }

  if (!data.password || !validator.isLength(data.password, { min: 6 })) {
    errors.push("Password must be at least 6 characters");
  }

  return errors;
};

export const validateLogin = (data: {
  email?: string;
  password?: string;
}) => {
  const errors: string[] = [];

  if (!data.email || !validator.isEmail(data.email)) {
    errors.push("Valid email is required");
  }

  if (!data.password || validator.isEmpty(data.password.trim())) {
    errors.push("Password is required");
  }

  return errors;
};