import {useState} from "react"
import "./Bid.css"


function Bid(){
    return(
        <>
            <div className="bidding-area">
                <footer>
                    <input
                        type="text"
                        placeholder="Enter you bid here"
                        className="bid-field"
                    />
                    <button className="bid-btn">Bid</button>
                </footer>
            </div>
        </>
    )
}

export default Bid;