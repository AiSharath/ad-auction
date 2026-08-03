import { useEffect, useState } from "react";
import "./RightPane.css"

function RightPane(){
    const [winner, setWinner] = useState(null);
    const [clearPrice, setClearPrice] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadWinner = async () => {
            try {
                const biddersResponse = await fetch("http://localhost:5000/api/bidders/all");
                const bidders = await biddersResponse.json();

                const auctionResponse = await fetch("http://localhost:5000/api/auctions/run", {
                    method: "POST",
                    headers: {
                        "content-type": "application/json",
                    },
                    body: JSON.stringify({
                        floorPrice: 0,
                        save: false,
                        bidders,
                    }),
                });

                const result = await auctionResponse.json();
                setWinner(result.winner);
                setClearPrice(result.clearPrice);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        loadWinner();
    }, []);

    return(
        <>
            <div className="rightpane">
                <div className="rightpane__header">
                    <p className="rightpane__eyebrow">Live auction</p>
                    <h3>Winner</h3>
                </div>

                {loading && <p className="rightpane__status">Loading auction result...</p>}
                {!loading && winner && (
                    <div className="winner">
                        <div className="winner__name-row">
                            <span className="winner__badge">#{winner.name?.charAt(0) || "W"}</span>
                            <div>
                                <p className="winner__name">{winner.name}</p>
                                <p className="winner__subtitle">Top bidder</p>
                            </div>
                        </div>

                        <div className="winner__stats">
                            <div className="winner__stat">
                                <span>Winning bid</span>
                                <strong>${winner.bidAmount}</strong>
                            </div>
                            <div className="winner__stat">
                                <span>Clear price</span>
                                <strong>${clearPrice}</strong>
                            </div>
                        </div>
                    </div>
                )}
                {!loading && !winner && <p className="rightpane__status">No winner yet.</p>}
            </div>
        </>
    )
}

export default RightPane;