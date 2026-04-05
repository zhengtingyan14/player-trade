const router = require("express").Router();
const { orders, trades } = require("../db");

// POST accept an existing order — creates a trade and removes the order
router.post("/accept", (req, res) => {
  const { order_id, player_name } = req.body;
  if (!order_id || !player_name)
    return res.status(400).json({ error: "order_id and player_name required" });

  const order = orders.findOne((o) => o.id === Number(order_id));
  if (!order) return res.status(404).json({ error: "Order not found" });
  if (order.player_name === player_name.trim())
    return res.status(400).json({ error: "Cannot accept your own order" });

  const buyer  = order.side === "ask" ? player_name.trim() : order.player_name;
  const seller = order.side === "bid" ? player_name.trim() : order.player_name;

  const trade = trades.insert({
    game_id:     order.game_id,
    item_id:     order.item_id,
    buyer_name:  buyer,
    seller_name: seller,
    quantity:    order.quantity,
    price:       order.price,
    traded_at:   new Date().toISOString(),
  });

  orders.remove(order.id);

  res.status(201).json(trade);
});

// GET trade history, optionally filtered by game/item
router.get("/", (req, res) => {
  const { game_id, item_id } = req.query;

  let results = trades.all();
  if (game_id && item_id)
    results = results.filter((t) => t.game_id === game_id && t.item_id === item_id);
  else if (game_id)
    results = results.filter((t) => t.game_id === game_id);

  results = results
    .sort((a, b) => b.traded_at.localeCompare(a.traded_at))
    .slice(0, 50);

  res.json(results);
});

module.exports = router;
