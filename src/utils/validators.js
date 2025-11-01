// Form Validation Utilities

export const validators = {
  required(value) {
    return value && value.toString().trim() !== ""
      ? null
      : "Field ini wajib diisi";
  },

  email(value) {
    if (!value) return "Email wajib diisi";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? null : "Format email tidak valid";
  },

  minLength(min) {
    return (value) => {
      if (!value) return `Minimal ${min} karakter`;
      return value.length >= min ? null : `Minimal ${min} karakter`;
    };
  },

  maxLength(max) {
    return (value) => {
      if (!value) return null;
      return value.length <= max ? null : `Maksimal ${max} karakter`;
    };
  },

  fileSize(maxSizeMB) {
    return (file) => {
      if (!file) return "File wajib diupload";
      const maxBytes = maxSizeMB * 1024 * 1024;
      return file.size <= maxBytes
        ? null
        : `Ukuran file maksimal ${maxSizeMB}MB`;
    };
  },

  fileType(allowedTypes) {
    return (file) => {
      if (!file) return "File wajib diupload";
      const fileType = file.type;
      return allowedTypes.includes(fileType)
        ? null
        : `Tipe file harus: ${allowedTypes.join(", ")}`;
    };
  },
};

export const validateForm = (values, rules) => {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const fieldRules = Array.isArray(rules[field])
      ? rules[field]
      : [rules[field]];

    for (const rule of fieldRules) {
      const error = rule(values[field]);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  });

  return errors;
};
