const express=require("express")
const router=express.Router()

const{ registerBidder,getBidders,deleteBidder,updateBidder}=require("../controllers/bidderController.js")


router.post("/register",registerBidder)

router.get("/all",getBidders)

router.delete("/delete/:id",deleteBidder)

router.put("/update/:id",updateBidder)

module.exports=router