const assert = require("node:assert/strict");
const { describe, it, beforeEach, afterEach } = require("node:test");

const { registerBidder } = require("../controllers/bidderController");
const Bidder = require("../models/Bidder");

describe("registerBidder", () => {
  let originalCreate;

  beforeEach(() => {
    originalCreate = Bidder.create;
  });

  afterEach(() => {
    Bidder.create = originalCreate;
  });

  it("creates a bidder and returns 201", async () => {
    const createdBidder = {
      _id: "bidder-1",
      name: "Alice",
      bidAmount: 42,
      budget: 100,
    };

    Bidder.create = async (payload) => {
      assert.deepEqual(payload, {
        name: "Alice",
        bidAmount: 42,
        budget: 100,
      });
      return createdBidder;
    };

    const req = {
      body: {
        name: "Alice",
        bidAmount: 42,
        budget: 100,
      },
    };

    const res = {
      statusCode: null,
      body: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(payload) {
        this.body = payload;
        return this;
      },
    };

    await registerBidder(req, res, () => {
      throw new Error("next should not be called");
    });

    assert.equal(res.statusCode, 201);
    assert.deepEqual(res.body, createdBidder);
  });
});
