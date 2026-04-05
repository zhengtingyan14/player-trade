const router = require("express").Router();
const { orders } = require("../db");

// GET order book for a specific item
router.get("/", (req, res) => {
  const { game_id, item_id } = req.query;
  if (!game_id || !item_id)
    return res.status(400).json({ error: "game_id and item_id required" });

  const bids = orders
    .find((o) => o.game_id === game_id && o.item_id === item_id && o.side === "bid")
    .sort((a, b) => b.price - a.price || a.created_at.localeCompare(b.created_at));

  const asks = orders
    .find((o) => o.game_id === game_id && o.item_id === item_id && o.side === "ask")
    .sort((a, b) => a.price - b.price || a.created_at.localeCompare(b.created_at));

  res.json({ bids, asks });
});

// POST new bid or ask
router.post("/", (req, res) => {
  const { game_id, item_id, player_name, side, quantity, price } = req.body;

  if (!game_id || !item_id || !player_name || !side || quantity == null || price == null)
    return res.status(400).json({ error: "Missing required fields" });
  if (!["bid", "ask"].includes(side))
    return res.status(400).json({ error: "side must be 'bid' or 'ask'" });
  if (Number(quantity) <= 0 || Number(price) <= 0)
    return res.status(400).json({ error: "quantity and price must be positive" });

  const order = orders.insert({
    game_id,
    item_id,
    player_name: player_name.trim(),
    side,
    quantity: Number(quantity),
    price: Number(price),
    created_at: new Date().toISOString(),
  });

  res.status(201).json(order);
});

// DELETE (cancel) an order
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const order = orders.findOne((o) => o.id === id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  orders.remove(id);
  res.json({ ok: true });
});

module.exports = router;
