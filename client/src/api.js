export async function getGames() {
  return fetch("/api/games").then((r) => r.json());
}

export async function getItems(gameId) {
  return fetch(`/api/games/${gameId}/items`).then((r) => r.json());
}

export async function getOrderBook(gameId, itemId) {
  return fetch(`/api/orders?game_id=${gameId}&item_id=${itemId}`).then((r) => r.json());
}

export async function postOrder(order) {
  return fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  }).then((r) => r.json());
}

export async function deleteOrder(id) {
  return fetch(`/api/orders/${id}`, { method: "DELETE" }).then((r) => r.json());
}

export async function acceptOrder(orderId, playerName) {
  return fetch("/api/trades/accept", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order_id: orderId, player_name: playerName }),
  }).then((r) => r.json());
}

export async function getTrades(gameId, itemId) {
  return fetch(`/api/trades?game_id=${gameId}&item_id=${itemId}`).then((r) => r.json());
}
