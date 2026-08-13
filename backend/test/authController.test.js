const assert = require("node:assert/strict");
const { describe, it, beforeEach, afterEach } = require("node:test");

const { registerBidder, loginBidder, registerSeller, loginSeller } = require("../controllers/authController");
const Bidder = require("../models/Bidder");
const Seller = require("../models/Seller");

describe("authController", () => {
  let originalBidderCreate;
  let originalSellerCreate;

  beforeEach(() => {
    originalBidderCreate = Bidder.create;
    originalSellerCreate = Seller.create;
  });

  afterEach(() => {
    Bidder.create = originalBidderCreate;
    Seller.create = originalSellerCreate;
  });

  it("registers a bidder and returns a token", async () => {
    const createdBidder = {
      _id: "bidder-1",
      name: "Alice",
      email: "alice@example.com",
      role: "bidder",
    };

    Bidder.create = async (payload) => {
      assert.equal(payload.role, "bidder");
      assert.equal(payload.email, "alice@example.com");
      assert.equal(payload.password.length > 0, true);
      return createdBidder;
    };

    const req = {
      body: {
        name: "Alice",
        email: "alice@example.com",
        password: "secret123",
        role: "bidder",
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
    assert.equal(Boolean(res.body.token), true);
    assert.equal(res.body.user.email, "alice@example.com");
  });

  it("logs in a seller with JWT", async () => {
    const sellerDoc = {
      _id: "seller-1",
      name: "Acme Ads",
      email: "seller@example.com",
      role: "seller",
      password: "hashedPassword",
      comparePassword: async (input) => input === "secret123",
    };

    Seller.findOne = async () => sellerDoc;

    const req = {
      body: {
        email: "seller@example.com",
        password: "secret123",
        role: "seller",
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

    await loginSeller(req, res, () => {
      throw new Error("next should not be called");
    });

    assert.equal(res.statusCode, 200);
    assert.equal(Boolean(res.body.token), true);
    assert.equal(res.body.user.role, "seller");
  });
});
