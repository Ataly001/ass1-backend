const http = require("http");
const { routeRequest } = require("./router");
const { sendError } = require("./utils");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();

  res.on("finish", () => {
    const ms = Date.now() - start;
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url} ${res.statusCode} ${ms}ms`);
  });

  try {
    await routeRequest(req, res);
  } catch (err) {
    if (res.headersSent) return;
    if (err && err.statusCode === 400) {
      sendError(res, 400, err.message);
    } else {
      sendError(res, 500, "Internal Server Error");
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
