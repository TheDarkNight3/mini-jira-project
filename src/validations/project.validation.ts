import validator from "validator";

export const validateCreateProject = (data: {
  name?: string;
  description?: string;
}) => {
  const errors: string[] = [];

  if (!data.name || validator.isEmpty(data.name.trim())) {
    errors.push("Project name is required");
  }

  return errors;
};