export const validateRecord = (req, res, next) => {
  const { amount, type, category, date } = req.body;

  const errors = [];

  if (!amount || isNaN(amount) || amount <= 0) {
    errors.push("Amount must be a positive number");
  }

  if (!type || !["income", "expense"].includes(type)) {
    errors.push("Type must be either income or expense");
  }

  if (
    !category ||
    typeof category !== "string" ||
    category.trim().length === 0
  ) {
    errors.push("Category is required and must be a non-empty string");
  }

  if (!date || isNaN(Date.parse(date))) {
    errors.push("Valid date is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
};

export const validateUser = (req, res, next) => {
  const { name, email, password, role } = req.body;

  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Valid email is required");
  }

  if (!password || password.length < 6) {
    errors.push("Password must be at least 6 characters long");
  }

  if (!role || !["admin", "analyst", "viewer"].includes(role)) {
    errors.push("Role must be admin, analyst, or viewer");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
};
