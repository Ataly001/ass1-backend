const ALLOWED_FIELDS = ["description", "amount", "category", "date"];

function isValidDate(str) {
  if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return false;
  }
  const date = new Date(str + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(str);
}

function pickFields(body) {
  const result = {};
  for (const key of ALLOWED_FIELDS) {
    if (key in body) {
      result[key] = body[key];
    }
  }
  return result;
}

function validateExpense(data, isPatch = false) {
  const errors = [];

  if (!isPatch || "description" in data) {
    if (typeof data.description !== "string" || data.description.trim() === "") {
      errors.push("description must be a non-empty string");
    }
  }

  if (!isPatch || "amount" in data) {
    if (typeof data.amount !== "number" || Number.isNaN(data.amount) || data.amount <= 0) {
      errors.push("amount must be a number greater than 0");
    }
  }

  if (!isPatch || "category" in data) {
    if (typeof data.category !== "string" || data.category.trim() === "") {
      errors.push("category must be a non-empty string");
    }
  }

  if (!isPatch || "date" in data) {
    if (!isValidDate(data.date)) {
      errors.push("date must be a valid date in YYYY-MM-DD format");
    }
  }

  return errors;
}

module.exports = {
  pickFields,
  validateExpense,
};
