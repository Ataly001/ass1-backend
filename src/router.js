const handlers = require("./handlers");
const { sendError } = require("./utils");

function methodNotAllowed(res, methods) {
  res.setHeader("Allow", methods.join(", "));
  return sendError(res, 405, "Method Not Allowed");
}

async function routeRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathName = url.pathname;
  const method = req.method;

  if (pathName === "/") {
    if (method === "GET") return handlers.getInfo(req, res);
    return methodNotAllowed(res, ["GET"]);
  }

  if (pathName === "/api/expenses") {
    if (method === "GET") return handlers.listExpenses(req, res, url.searchParams);
    if (method === "POST") return handlers.createExpense(req, res);
    return methodNotAllowed(res, ["GET", "POST"]);
  }

  const parts = pathName.split("/").filter(Boolean);
  // Ожидаем путь вида ["api", "expenses", "<id>"]
  if (parts.length === 3 && parts[0] === "api" && parts[1] === "expenses") {
    const id = decodeURIComponent(parts[2]);
    if (method === "GET") return handlers.getExpenseById(req, res, id);
    if (method === "PUT") return handlers.replaceExpense(req, res, id);
    if (method === "PATCH") return handlers.updateExpense(req, res, id);
    if (method === "DELETE") return handlers.deleteExpense(req, res, id);
    return methodNotAllowed(res, ["GET", "PUT", "PATCH", "DELETE"]);
  }

  return sendError(res, 404, "Not Found");
}

module.exports = {
  routeRequest,
};
