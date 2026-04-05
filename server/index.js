const express = require("express");
const cors    = require("cors");
const path    = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/games",  require("./routes/games"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/trades", require("./routes/trades"));

// In production, serve the built React app
if (process.env.NODE_ENV === "production") {
  const dist = path.join(__dirname, "../client/dist");
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API ready → http://localhost:${PORT}`));
