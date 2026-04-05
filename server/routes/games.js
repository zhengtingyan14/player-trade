const router = require("express").Router();
const catalog = require("../catalog");

router.get("/", (_req, res) => {
  res.json(Object.entries(catalog).map(([id, g]) => ({ id, name: g.name })));
});

router.get("/:gameId/items", (req, res) => {
  const game = catalog[req.params.gameId];
  if (!game) return res.status(404).json({ error: "Game not found" });
  res.json(game.items);
});

module.exports = router;
