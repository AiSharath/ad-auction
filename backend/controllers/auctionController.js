const Auction = require("../models/Auction.js");
const AuctionEngine = require("../engine/AuctionEngine.js");

const runAuction = async (req, res, next) => {
    try {
        const { floorPrice = 0, bidders = [], save = false } = req.body;
        const engine = new AuctionEngine(Number(floorPrice));

        bidders.forEach((bidder) => engine.addBidder(bidder));

        const result = engine.runAuction();

        if (!result) {
            return res.status(200).json({
                winner: null,
                clearPrice: Number(floorPrice),
                allBids: bidders,
            });
        }

        if (save) {
            const auction = await Auction.create(result);
            return res.status(200).json({ ...result, auction });
        }

        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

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
        const { winner, clearPrice, allBids } = req.body;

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
    runAuction,
    registerAuction,
    deleteAuction,
    updateAuction
}