import { acceptOrder, deleteOrder } from "../api";

export default function OrderBook({ orderBook, playerName, onRefresh }) {
  const { bids, asks } = orderBook;

  const handleAccept = async (orderId) => {
    if (!playerName.trim()) return alert("Enter your player name in the top bar first.");
    const result = await acceptOrder(orderId, playerName.trim());
    if (result.error) alert(result.error);
    else onRefresh();
  };

  const handleCancel = async (orderId) => {
    await deleteOrder(orderId);
    onRefresh();
  };

  const renderRows = (orders, side) => {
    if (orders.length === 0) {
      return (
        <tr>
          <td colSpan={4} className="empty-state">No open {side}s</td>
        </tr>
      );
    }
    return orders.map((o) => (
      <tr key={o.id} className={`${side}-row`}>
        <td className={`price-${side}`}>{o.price.toLocaleString()}</td>
        <td>{o.quantity}</td>
        <td>{o.player_name}</td>
        <td>
          {o.player_name === playerName.trim() ? (
            <button className="btn-cancel" onClick={() => handleCancel(o.id)}>
              Cancel
            </button>
          ) : (
            <button className="btn-accept" onClick={() => handleAccept(o.id)}>
              Accept
            </button>
          )}
        </td>
      </tr>
    ));
  };

  return (
    <div className="card">
      <div className="card-header">Order Book</div>
      <div className="order-book-grid">
        <div className="order-book-side bids">
          <h4>Bids — Buy</h4>
          <table>
            <thead>
              <tr>
                <th>Price</th>
                <th>Qty</th>
                <th>Player</th>
                <th></th>
              </tr>
            </thead>
            <tbody>{renderRows(bids, "bid")}</tbody>
          </table>
        </div>
        <div className="order-book-side asks">
          <h4>Asks — Sell</h4>
          <table>
            <thead>
              <tr>
                <th>Price</th>
                <th>Qty</th>
                <th>Player</th>
                <th></th>
              </tr>
            </thead>
            <tbody>{renderRows(asks, "ask")}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
