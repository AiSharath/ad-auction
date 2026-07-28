const mongoose = require("mongoose");

const auctionSchema = mongoose.Schema(
  {
    winner: {
      name: String,
      bidAmount: Number,
      budget: Number,
    },
    clearPrice: {
      type: Number,
    },
    allBids: [
      {
        name: String,
        bidAmount: Number,
        budget: Number,
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Auction = mongoose.model("Auction", auctionSchema);

module.exports = Auction;
