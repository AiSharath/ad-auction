const express=require("express")
const router=express.Router()


const{registerAuction,deleteAuction,updateAuction}=require("../controllers/auctionController.js")

router.post("/register",registerAuction)

router.delete("/delete/:id",deleteAuction)

router.put("/update/:id",updateAuction)


module.exports=router