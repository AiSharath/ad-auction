const express = require("express");
const cors = require("cors");

const auctionRoutes = require("./routes/auctionRoutes");
const bidderRoutes = require("./routes/bidderRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auctions", auctionRoutes);
app.use("/api/bidders", bidderRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
