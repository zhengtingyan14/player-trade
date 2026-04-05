const fs   = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

function makeStore(filename) {
  const file = path.join(DATA_DIR, filename);
  if (!fs.existsSync(file)) fs.writeFileSync(file, "[]");

  function load() {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  }

  function save(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  }

  return {
    all() {
      return load();
    },
    find(predicate) {
      return load().filter(predicate);
    },
    findOne(predicate) {
      return load().find(predicate) ?? null;
    },
    insert(record) {
      const data = load();
      const maxId = data.length ? Math.max(...data.map((r) => r.id)) : 0;
      const row = { id: maxId + 1, ...record };
      data.push(row);
      save(data);
      return row;
    },
    remove(id) {
      save(load().filter((r) => r.id !== id));
    },
  };
}

module.exports = {
  orders: makeStore("orders.json"),
  trades: makeStore("trades.json"),
};
