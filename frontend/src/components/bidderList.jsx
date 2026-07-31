import { useEffect, useState } from "react";
import "./bidderList.css";

function BidderList() {
    const [bidders, setBidders] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/bidders/all")
            .then((res) => res.json())
            .then((data) => setBidders(data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <div className="list-container">
            <ul className="list">
                {bidders.map((bidder) => (
                    <li key={bidder._id} className="">
                        <p>{bidder.name}-${bidder.bidAmount}
                            <br/>Budget ${bidder.budget}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BidderList;