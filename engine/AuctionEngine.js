const PriorityQueue=require("./PriorityQueue.js")

class AuctionEngine{
    constructor(floorPrice){
        this.floorPrice=floorPrice
        this.queue=new PriorityQueue()
        this.bidders=[]
    }

    addBidder(bidder){
        this.bidders.push(bidder)
    }

    runAuction(){
        this.bidders.forEach(bidder=>{
            if(bidder.budget>0 && bidder.bidAmount>=this.floorPrice){
                this.queue.insert(bidder)
            }
        })
        if(this.queue.isEmpty()) return null
        
    }
}