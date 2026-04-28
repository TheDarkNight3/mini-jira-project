import validator from "validator";

export const validateCreateTask = (data: { title?: string }) => {
  const errors: string[] = [];

  if (!data.title || validator.isEmpty(data.title.trim())) {
    errors.push("Task title is required");
  }

  return errors;
};