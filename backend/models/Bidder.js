const mongoose = require("mongoose");

const bidderSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    bidAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    budget: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

const Bidder = mongoose.model("Bidder", bidderSchema);

module.exports = Bidder;
