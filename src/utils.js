function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders,
  });
  res.end(JSON.stringify(payload));
}

function sendNoContent(res) {
  res.writeHead(204);
  res.end();
}

function sendError(res, statusCode, message, details = []) {
  const error = { status: statusCode, message };
  if (details.length > 0) {
    error.details = details;
  }
  sendJson(res, statusCode, { error });
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";

    req.on("data", (chunk) => {
      raw += chunk;
    });

    req.on("end", () => {
      const text = raw.trim();
      if (!text) {
        const err = new Error("Request body must be a JSON object");
        err.statusCode = 400;
        return reject(err);
      }

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        const err = new Error("Invalid JSON");
        err.statusCode = 400;
        return reject(err);
      }

      if (typeof data !== "object" || data === null || Array.isArray(data)) {
        const err = new Error("Request body must be a JSON object");
        err.statusCode = 400;
        return reject(err);
      }

      resolve(data);
    });

    req.on("error", reject);
  });
}

module.exports = {
  sendJson,
  sendNoContent,
  sendError,
  parseJsonBody,
};
