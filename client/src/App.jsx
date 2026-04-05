import { useState, useEffect, useCallback } from "react";
import { getGames, getItems, getOrderBook, getTrades } from "./api";
import GamePicker from "./components/GamePicker";
import ItemPicker from "./components/ItemPicker";
import OrderBook from "./components/OrderBook";
import PostOrder from "./components/PostOrder";
import TradeHistory from "./components/TradeHistory";

const POLL_MS = 5000;

export default function App() {
  const [playerName, setPlayerName] = useState("");
  const [games, setGames] = useState([]);
  const [gameId, setGameId] = useState(null);
  const [items, setItems] = useState([]);
  const [itemId, setItemId] = useState(null);
  const [orderBook, setOrderBook] = useState({ bids: [], asks: [] });
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    getGames().then((g) => {
      setGames(g);
      if (g.length) setGameId(g[0].id);
    });
  }, []);

  useEffect(() => {
    if (!gameId) return;
    setItemId(null);
    getItems(gameId).then((i) => {
      setItems(i);
      if (i.length) setItemId(i[0].id);
    });
  }, [gameId]);

  const refresh = useCallback(async () => {
    if (!gameId || !itemId) return;
    const [book, history] = await Promise.all([
      getOrderBook(gameId, itemId),
      getTrades(gameId, itemId),
    ]);
    setOrderBook(book);
    setTrades(history);
  }, [gameId, itemId]);

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, POLL_MS);
    return () => clearInterval(t);
  }, [refresh]);

  return (
    <div className="app">
      <header className="header">
        <h1>Player Trade</h1>
        <div className="spacer" />
        <div className="player-name-wrap">
          <span>Player:</span>
          <input
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
      </header>

      <GamePicker games={games} selected={gameId} onSelect={setGameId} />

      <div className="body">
        <aside className="sidebar">
          <ItemPicker items={items} selected={itemId} onSelect={setItemId} />
        </aside>

        <main className="content">
          {gameId && itemId ? (
            <>
              <OrderBook
                orderBook={orderBook}
                playerName={playerName}
                onRefresh={refresh}
              />
              <PostOrder
                gameId={gameId}
                itemId={itemId}
                playerName={playerName}
                onPosted={refresh}
              />
              <TradeHistory trades={trades} />
            </>
          ) : (
            <p style={{ color: "var(--muted)", padding: 20 }}>Loading...</p>
          )}
        </main>
      </div>
    </div>
  );
}
