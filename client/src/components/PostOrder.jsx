import { useState } from "react";
import { postOrder } from "../api";

export default function PostOrder({ gameId, itemId, playerName, onPosted }) {
  const [side, setSide] = useState("bid");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState(null); // { text, type: "error"|"success" }

  const handleSubmit = async () => {
    setMessage(null);
    if (!playerName.trim()) return setMessage({ text: "Enter your player name in the top bar.", type: "error" });
    if (!quantity || !price)  return setMessage({ text: "Quantity and price are required.", type: "error" });
    if (Number(quantity) <= 0 || Number(price) <= 0)
      return setMessage({ text: "Quantity and price must be positive.", type: "error" });

    const res = await postOrder({
      game_id:     gameId,
      item_id:     itemId,
      player_name: playerName.trim(),
      side,
      quantity:    Number(quantity),
      price:       Number(price),
    });

    if (res.error) {
      setMessage({ text: res.error, type: "error" });
    } else {
      setMessage({
        text: `${side === "bid" ? "Bid" : "Ask"} posted: ${Number(price).toLocaleString()} × ${quantity}`,
        type: "success",
      });
      setQuantity("");
      setPrice("");
      onPosted();
    }
  };

  return (
    <div className="card">
      <div className="card-header">Post Order</div>
      <div className="post-order-form">
        <div className="form-field">
          <label>Side</label>
          <div className="side-toggle">
            <button
              className={side === "bid" ? "active-bid" : ""}
              onClick={() => setSide("bid")}
            >
              Bid
            </button>
            <button
              className={side === "ask" ? "active-ask" : ""}
              onClick={() => setSide("ask")}
            >
              Ask
            </button>
          </div>
        </div>

        <div className="form-field">
          <label>Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 10"
          />
        </div>

        <div className="form-field">
          <label>Price (per unit)</label>
          <input
            type="number"
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 500"
          />
        </div>

        <button
          className={side === "bid" ? "btn-submit-bid" : "btn-submit-ask"}
          onClick={handleSubmit}
        >
          Post {side === "bid" ? "Bid" : "Ask"}
        </button>
      </div>

      {message && (
        <div className={`form-message ${message.type}`}>{message.text}</div>
      )}
    </div>
  );
}
