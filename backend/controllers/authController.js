const jwt = require("jsonwebtoken");
const Bidder = require("../models/Bidder");
const Seller = require("../models/Seller");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-key";

const signToken = (user) => jwt.sign(
  {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
  JWT_SECRET,
  { expiresIn: "7d" },
);

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const registerBidder = async (req, res, next) => {
  try {
    const { name, email, password, bidAmount = 0, budget = 0 } = req.body;

    const bidder = await Bidder.create({
      name,
      email,
      password,
      bidAmount,
      budget,
      role: "bidder",
    });

    const token = signToken(bidder);

    return res.status(201).json({
      message: "Bidder registered successfully",
      token,
      user: sanitizeUser(bidder),
    });
  } catch (error) {
    next(error);
  }
};

const loginBidder = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const bidder = await Bidder.findOne({ email });
    if (!bidder) {
      return res.status(401).json({ message: "Invalid bidder credentials" });
    }

    const isMatch = await bidder.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid bidder credentials" });
    }

    const token = signToken(bidder);

    return res.status(200).json({
      message: "Bidder login successful",
      token,
      user: sanitizeUser(bidder),
    });
  } catch (error) {
    next(error);
  }
};

const registerSeller = async (req, res, next) => {
  try {
    const { name, email, password, company = "" } = req.body;

    const seller = await Seller.create({
      name,
      email,
      password,
      company,
      role: "seller",
    });

    const token = signToken(seller);

    return res.status(201).json({
      message: "Seller registered successfully",
      token,
      user: sanitizeUser(seller),
    });
  } catch (error) {
    next(error);
  }
};

const loginSeller = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const seller = await Seller.findOne({ email });
    if (!seller) {
      return res.status(401).json({ message: "Invalid seller credentials" });
    }

    const isMatch = await seller.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid seller credentials" });
    }

    const token = signToken(seller);

    return res.status(200).json({
      message: "Seller login successful",
      token,
      user: sanitizeUser(seller),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerBidder,
  loginBidder,
  registerSeller,
  loginSeller,
};
