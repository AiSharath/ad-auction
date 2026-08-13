const express = require("express");
const router = express.Router();

const { registerBidder, getBidders, deleteBidder, updateBidder } = require("../controllers/bidderController.js");
const { loginBidder, registerSeller, loginSeller } = require("../controllers/authController.js");

router.post("/register", registerBidder);
router.post("/login", loginBidder);
router.post("/register-seller", registerSeller);
router.post("/login-seller", loginSeller);

router.get("/all", getBidders);
router.delete("/delete/:id", deleteBidder);
router.put("/update/:id", updateBidder);

module.exports = router;