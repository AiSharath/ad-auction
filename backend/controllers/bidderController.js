const Bidder = require("../models/Bidder");

const registerBidder = async (req, res, next) => {
  try {
    const { name, bidAmount, budget } = req.body;

    const bidder = await Bidder.create({
      name,
      bidAmount,
      budget,
    });

    return res.status(201).json(bidder);
  } catch (error) {
    next(error);
  }
};

const getBidders=async (req,res,next)=>{
    try{
        const bidders=await Bidder.find()

        return res.status(200).json(bidders)
    }catch(error){
        next(error)
    }
}


const deleteBidder=async (req,res,next)=>{
    try{
        const{id}=req.params

        const bidder=await Bidder.findByIdAndDelete(id);
        if(!bidder){
            return res.status(404).json({message:"Bidder not found"})
        }
        return res.status(200).json({message:"Bidder deleted successfully",bidder})
    }catch(error){
        next(error)
    }
}

const updateBidder=async (req,res,next)=>{
    try{
        const { id }=req.params
        const {name,budget,bidAmount}=req.body;

        const bidder=await Bidder.findByIdAndUpdate(id,{
            name,
            budget,
            bidAmount
        },{
            new:true,
            runValidators:true,
        }
    );

    if(!bidder){
        return res.status(404).json({message:"Bidder was not found"})
    }
    return res.status(200).json({message:"Updated successfully"})
    }catch(error){
        next(error)
    }
}

module.exports = { 
    registerBidder,
    getBidders,
    deleteBidder,
    updateBidder
 };