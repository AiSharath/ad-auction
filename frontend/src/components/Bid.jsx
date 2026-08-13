import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import "./Bid.css";

const socket = io("http://localhost:5000");

function Bid({ auctionId }) {

    const [bid, setBid] = useState("");
    const [currentBid, setCurrentBid] = useState(0);

    useEffect(() => {

        socket.emit("joinAuction", auctionId);

        socket.on("newBid", (newBid) => {
            console.log("New bid received:", newBid);

            setCurrentBid(newBid.amount);
        });

        return () => {
            socket.off("newBid");
        };

    }, [auctionId]);


    const handleBid = () => {

        if (!bid) {
            return;
        }

        socket.emit("placeBid", {
            auctionId,
            amount: Number(bid)
        });

        setBid("");
    };


    return (
        <>
            <div className="bidding-area">

                <div>
                    Current Bid: ₹{currentBid}
                </div>

                <footer>

                    <input
                        type="number"
                        placeholder="Enter your bid here"
                        className="bid-field"
                        value={bid}
                        onChange={(e) => setBid(e.target.value)}
                    />

                    <button
                        className="bid-btn"
                        onClick={handleBid}
                    >
                        Bid
                    </button>

                </footer>

            </div>
        </>
    );
}

export default Bid;