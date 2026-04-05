export default function TradeHistory({ trades }) {
  return (
    <div className="card">
      <div className="card-header">Trade History</div>
      <div className="trade-history">
        {trades.length === 0 ? (
          <div className="empty-state">No trades yet</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Price</th>
                <th>Qty</th>
                <th>Buyer</th>
                <th>Seller</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((t) => (
                <tr key={t.id}>
                  <td className="price-bid">{t.price.toLocaleString()}</td>
                  <td>{t.quantity}</td>
                  <td>{t.buyer_name}</td>
                  <td>{t.seller_name}</td>
                  <td style={{ color: "var(--muted)" }}>
                    {new Date(t.traded_at).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
