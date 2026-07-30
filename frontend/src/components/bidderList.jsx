import {useEffect,useState} from "react"
import "./bidderList.css"

function bidderList(){
    const [bidders,setBidders]=useState([]);


    // useEffect(()=>{
    //     fetch("https://localhost:5000/api/bidders/")
    //     .then(()=>)
    //     .then(()=>)
    //     .catch(()=>)
    // })

    return(
        <>
            <div className="list-container">
                <ul className="list">
                    <li>
                        <p>
                            Bidder Name1
                            Bid Amount1
                        </p>
                    </li>
                    <li>
                        <p>
                            Bidder Name2
                            Bid Amount2
                        </p>
                    </li>
                    <li>
                        <p>
                            Bidder Name3
                            Bid Amount3
                        </p>
                    </li>
                    <li>
                        <p>
                            Bidder Name4
                            Bid Amount4
                        </p>
                    </li>
                </ul>                
            </div>
        </>
    )
}

export default bidderList;