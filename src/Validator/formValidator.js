// Shared validation rules for forms across the admin panel.

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

const PHONE_REGEX = /^\+?[0-9][0-9\s()-]{6,19}$/;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const DEFAULT_IMAGE_MAX_SIZE = 10 * 1024 * 1024;

const isEmpty = (value) =>
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "") ||
  (Array.isArray(value) && value.length === 0);

const validWebAddress = (value) => {
  if (isEmpty(value)) return true;

  try {
    const url = new URL(String(value).trim());
    return (
      (url.protocol === "http:" || url.protocol === "https:") ||
      "Enter a valid website address starting with http:// or https://."
    );
  } catch {
    return "Enter a valid website address starting with http:// or https://.";
  }
};

const validModules = (modules) => {
  if (!Array.isArray(modules)) return "Modules must be a list.";

  const isComplete = modules.every(
    (module) =>
      module?.module?.trim() &&
      module?.topic?.trim() &&
      Number.isFinite(Number(module?.hours)) &&
      Number(module?.hours) > 0 &&
      module?.delivery?.trim()
  );

  return isComplete || "Complete each module's name, topic, positive hours, and delivery mode.";
};

export const formValidators = {
  email: {
    required: "Email address is required.",
    pattern: {
      value: EMAIL_REGEX,
      message: "Please enter a valid email address.",
    },
    maxLength: {
      value: 254,
      message: "Email address must be 254 characters or fewer.",
    },
    validate: (value) =>
      String(value ?? "").trim().length > 0 || "Email address cannot be blank.",
  },
  password: {
    required: "Password is required.",
    maxLength: {
      value: 128,
      message: "Password must be 128 characters or fewer.",
    },
    validate: (value) =>
      String(value ?? "").trim().length > 0 || "Password cannot be blank.",
  },
  mobile: {
    required: "Mobile number is required.",
    pattern: {
      value: INDIAN_MOBILE_REGEX,
      message: "Please enter a valid 10-digit Indian mobile number.",
    },
  },
};

export const buildRules = (field) => {
  const rules = {};
  const requiredMessage = `${field.label} is required.`;

  if (field.deps) {
    rules.deps = field.deps;
  }

  if (field.required) {
    rules.required = requiredMessage;
  }

  if (field.type === "password") {
    const maxLength = field.maxLength || 128;
    rules.maxLength = {
      value: maxLength,
      message: `${field.label} must be ${maxLength} characters or fewer.`,
    };

    if (field.minLength) {
      rules.minLength = {
        value: field.minLength,
        message: `${field.label} must be at least ${field.minLength} characters.`,
      };
    }

    rules.validate = (value, values) => {
      if (isEmpty(value)) return field.required ? requiredMessage : true;
      if (field.matchField && value !== values[field.matchField]) {
        return `${field.label} must match ${field.matchLabel || "the new password"}.`;
      }
      return true;
    };
  }

  if (field.type === "email") {
    rules.pattern = {
      value: EMAIL_REGEX,
      message: "Please enter a valid email address.",
    };
    rules.maxLength = {
      value: field.maxLength || 254,
      message: `${field.label} is too long.`,
    };
  }

  if (field.type === "url") {
    rules.maxLength = {
      value: field.maxLength || 2048,
      message: `${field.label} must be 2048 characters or fewer.`,
    };
    rules.validate = (value) => {
      if (isEmpty(value)) return field.required ? requiredMessage : true;
      return validWebAddress(value);
    };
  }

  if (field.type === "text" || field.type === "textarea" || field.type === "lines") {
    const maxLength =
      field.maxLength || (field.type === "textarea" || field.type === "lines" ? 20000 : 255);
    rules.maxLength = {
      value: maxLength,
      message: `${field.label} must be ${maxLength} characters or fewer.`,
    };

    if (field.required) {
      rules.validate = (value) => !isEmpty(value) || requiredMessage;
    }

    if (field.name === "contact_phone" || field.type === "tel") {
      rules.pattern = {
        value: PHONE_REGEX,
        message: "Enter a valid phone number, including country code if needed.",
      };
    }

    if (field.name === "mobile" || field.name === "mobile_number") {
      rules.pattern = {
        value: INDIAN_MOBILE_REGEX,
        message: "Please enter a valid 10-digit Indian mobile number.",
      };
    }

    if (field.pattern) {
      rules.pattern = {
        value: field.pattern,
        message: field.patternMessage || `${field.label} has an invalid format.`,
      };
    }
  }

  if (field.type === "number") {
    rules.valueAsNumber = true;
    rules.validate = (value) => {
      if (Number.isNaN(value) || isEmpty(value)) {
        return field.required ? requiredMessage : true;
      }

      if (!Number.isFinite(Number(value))) return `${field.label} must be a valid number.`;
      if (field.min !== undefined && Number(value) < field.min) {
        return `${field.label} must be at least ${field.min}.`;
      }
      if (field.max !== undefined && Number(value) > field.max) {
        return `${field.label} must be ${field.max} or less.`;
      }

      return true;
    };
  }

  if (field.type === "date") {
    rules.validate = (value) => {
      if (isEmpty(value)) return field.required ? requiredMessage : true;
      return !Number.isNaN(Date.parse(value)) || "Enter a valid date.";
    };
  }

  if (field.type === "select" && field.options?.length) {
    rules.validate = (value) => {
      if (isEmpty(value)) return field.required ? requiredMessage : true;
      return (
        field.options.some((option) => String(option.value) === String(value)) ||
        `Choose a valid ${field.label.toLowerCase()}.`
      );
    };
  }

  if (field.type === "checkbox" && field.required) {
    rules.validate = (value) => value === true || `${field.label} must be accepted.`;
  }

  if (field.type === "image") {
    rules.validate = (value) => {
      if (isEmpty(value)) return field.required ? requiredMessage : true;
      if (typeof value === "string") return true;
      if (typeof File === "undefined" || !(value instanceof File)) {
        return "Choose an image file.";
      }
      if (!IMAGE_TYPES.includes(value.type)) return "Choose a JPG, PNG, or WebP image.";
      const maxFileSize = field.maxFileSize || DEFAULT_IMAGE_MAX_SIZE;
      if (value.size > maxFileSize) {
        const maxSizeMb = Math.round(maxFileSize / (1024 * 1024));
        return `${field.label} must be ${maxSizeMb} MB or smaller.`;
      }
      return true;
    };
  }

  if (field.type === "lines" && field.required) {
    rules.validate = (value) => !isEmpty(value) || requiredMessage;
  }

  if (field.type === "custom" && field.name === "modules") {
    rules.validate = validModules;
  }

  return rules;
};
