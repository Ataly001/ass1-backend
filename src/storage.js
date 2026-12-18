const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "expenses.json");

async function readAll() {
  try {
    const content = await fs.readFile(filePath, "utf8");
    const list = JSON.parse(content);
    return Array.isArray(list) ? list : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, "[]\n", "utf8");
      return [];
    }
    throw err;
  }
}

async function writeAll(records) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(records, null, 2) + "\n", "utf8");
}

module.exports = {
  readAll,
  writeAll,
};
