const crypto = require("crypto");
const storage = require("./storage");
const { pickFields, validateExpense } = require("./validate");
const { sendJson, sendNoContent, sendError, parseJsonBody } = require("./utils");

async function getInfo(req, res) {
  sendJson(res, 200, {
    name: "Ataly Zhailybaev",
    group: "SE-2530",
    variant: 9,
    resource: "expenses",
    endpoints: [
      "GET /",
      "GET /api/expenses",
      "GET /api/expenses/:id",
      "POST /api/expenses",
      "PUT /api/expenses/:id",
      "PATCH /api/expenses/:id",
      "DELETE /api/expenses/:id",
    ],
  });
}

async function listExpenses(req, res, query) {
  const list = await storage.readAll();
  const category = query.get("category");

  const items = category
    ? list.filter(
        (item) =>
          typeof item.category === "string" &&
          item.category.toLowerCase() === category.toLowerCase()
      )
    : list;

  sendJson(res, 200, { count: items.length, data: items });
}

async function getExpenseById(req, res, id) {
  const list = await storage.readAll();
  const item = list.find((el) => el.id === id);

  if (!item) {
    return sendError(res, 404, "Expense not found");
  }

  sendJson(res, 200, { data: item });
}

async function createExpense(req, res) {
  const body = await parseJsonBody(req);
  const input = pickFields(body);
  const errors = validateExpense(input, false);

  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const now = new Date().toISOString();
  const newItem = {
    id: crypto.randomUUID(),
    description: input.description.trim(),
    amount: input.amount,
    category: input.category.trim(),
    date: input.date,
    createdAt: now,
    updatedAt: now,
  };

  const list = await storage.readAll();
  list.push(newItem);
  await storage.writeAll(list);

  sendJson(res, 201, { data: newItem }, { Location: `/api/expenses/${newItem.id}` });
}

async function replaceExpense(req, res, id) {
  const list = await storage.readAll();
  const index = list.findIndex((el) => el.id === id);

  if (index === -1) {
    return sendError(res, 404, "Expense not found");
  }

  const body = await parseJsonBody(req);
  const input = pickFields(body);
  const errors = validateExpense(input, false);

  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const oldItem = list[index];
  const updatedItem = {
    id: oldItem.id,
    description: input.description.trim(),
    amount: input.amount,
    category: input.category.trim(),
    date: input.date,
    createdAt: oldItem.createdAt,
    updatedAt: new Date().toISOString(),
  };

  list[index] = updatedItem;
  await storage.writeAll(list);

  sendJson(res, 200, { data: updatedItem });
}

async function updateExpense(req, res, id) {
  const list = await storage.readAll();
  const index = list.findIndex((el) => el.id === id);

  if (index === -1) {
    return sendError(res, 404, "Expense not found");
  }

  const body = await parseJsonBody(req);
  const input = pickFields(body);
  const errors = validateExpense(input, true);

  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const oldItem = list[index];
  const updatedItem = {
    ...oldItem,
    description: "description" in input ? input.description.trim() : oldItem.description,
    amount: "amount" in input ? input.amount : oldItem.amount,
    category: "category" in input ? input.category.trim() : oldItem.category,
    date: "date" in input ? input.date : oldItem.date,
    id: oldItem.id,
    createdAt: oldItem.createdAt,
    updatedAt: new Date().toISOString(),
  };

  list[index] = updatedItem;
  await storage.writeAll(list);

  sendJson(res, 200, { data: updatedItem });
}

async function deleteExpense(req, res, id) {
  const list = await storage.readAll();
  const index = list.findIndex((el) => el.id === id);

  if (index === -1) {
    return sendError(res, 404, "Expense not found");
  }

  list.splice(index, 1);
  await storage.writeAll(list);

  sendNoContent(res);
}

module.exports = {
  getInfo,
  listExpenses,
  getExpenseById,
  createExpense,
  replaceExpense,
  updateExpense,
  deleteExpense,
};
