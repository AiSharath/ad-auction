const express = require("express");
const cors = require("cors");

const AuctionEngine = require("./engine/AuctionEngine");
const Auction = require("./models/Auction");
const Bidder = require("./models/Bidder");

const app = express();

app.use(cors());
app.use(express.json());

function isDatabaseConnected() {
  return Auction.db.readyState === 1;
}

function normalizeBidder(bidder) {
  return {
    name: bidder.name || bidder.bidderName,
    bidAmount: bidder.bidAmount ?? bidder.biddingAmount,
    budget: bidder.budget,
  };
}

function validateBidder(bidder, index) {
  const normalized = normalizeBidder(bidder);
  const label = `bidders[${index}]`;

  if (!normalized.name || typeof normalized.name !== "string") {
    return `${label}.name is required`;
  }

  if (typeof normalized.bidAmount !== "number" || normalized.bidAmount < 0) {
    return `${label}.bidAmount must be a non-negative number`;
  }

  if (typeof normalized.budget !== "number" || normalized.budget < 0) {
    return `${label}.budget must be a non-negative number`;
  }

  return null;
}

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    database: isDatabaseConnected() ? "connected" : "disconnected",
  });
});

app.post("/api/auctions/run", async (req, res, next) => {
  try {
    const { floorPrice, bidders = [], save = isDatabaseConnected() } = req.body;

    if (typeof floorPrice !== "number" || floorPrice < 0) {
      return res.status(400).json({ error: "floorPrice must be a non-negative number" });
    }

    if (!Array.isArray(bidders) || bidders.length === 0) {
      return res.status(400).json({ error: "bidders must be a non-empty array" });
    }

    const errors = bidders.map(validateBidder).filter(Boolean);
    if (errors.length > 0) {
      return res.status(400).json({ error: "Invalid bidders", details: errors });
    }

    const engine = new AuctionEngine(floorPrice);
    bidders.map(normalizeBidder).forEach((bidder) => engine.addBidder(bidder));

    const result = engine.runAuction();
    if (!result) {
      return res.status(200).json({
        winner: null,
        clearPrice: null,
        allBids: bidders.map(normalizeBidder),
      });
    }

    if (save) {
      if (!isDatabaseConnected()) {
        return res.status(503).json({ error: "Database is not connected" });
      }

      const saved = await Auction.create(result);
      return res.status(201).json(saved);
    }

    return res.json(result);
  } catch (error) {
    next(error);
  }
});

app.get("/api/auctions", async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ error: "Database is not connected" });
    }

    const auctions = await Auction.find().sort({ createdAt: -1 });
    return res.json(auctions);
  } catch (error) {
    next(error);
  }
});

app.get("/api/auctions/:id", async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ error: "Database is not connected" });
    }

    const auction = await Auction.findById(req.params.id);
    if (!auction) {
      return res.status(404).json({ error: "Auction not found" });
    }

    return res.json(auction);
  } catch (error) {
    next(error);
  }
});

app.post("/api/bidders", async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ error: "Database is not connected" });
    }

    const error = validateBidder(req.body, 0);
    if (error) {
      return res.status(400).json({ error });
    }

    const bidder = await Bidder.create(normalizeBidder(req.body));
    return res.status(201).json(bidder);
  } catch (error) {
    next(error);
  }
});

app.get("/api/bidders", async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ error: "Database is not connected" });
    }

    const bidders = await Bidder.find().sort({ createdAt: -1 });
    return res.json(bidders);
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
