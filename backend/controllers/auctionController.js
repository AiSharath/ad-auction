const Auction=require("../models/Auction.js")

const registerAuction=async (req,res,next)=>{
    try{
        const { winner,clearPrice,allBids}=req.body;

        const auction=await Auction.create({
            winner,
            clearPrice,
            allBids
        })
        return res.status(200).json({auction});
    }catch(error){
        next(error)
    }
}


const deleteAuction=async (req,res,next)=>{
    try{
        const {id}=req.params;

        const auction=await Auction.findByIdAndDelete(id);
        if(!auction){
            return res.status(404).json({message:"The auction is not found"});
        }
        return res.status(200).json({auction})
    }catch(error){
        next(error)
    }
}

const updateAuction=async (req,res,next)=>{
    try{
        const {id}=req.params

        const auction=await Auction.findByIdAndUpdate(
            id,
            {
                winner,
                clearPrice,
                allBids
            },
            {
                new:true,
                runValidators:true,
        })
    }catch(error){
        next(error)
    }
}


module.exports={
    registerAuction,
    deleteAuction,
    updateAuction
}