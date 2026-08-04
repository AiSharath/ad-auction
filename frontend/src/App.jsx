import BidderList from "./components/bidderList.jsx"
import Bid from "./components/Bid.jsx"
import RightPane from "./components/RightPane.jsx"
import LeftPane from "./components/LeftPane.jsx"
import "./components/App.css"

function App(){
  return(
    <div className="app-layout">
      <main className="app-shell">
        <LeftPane/>
        <BidderList/>
        <RightPane/>
      </main>
      <Bid/>
    </div>
  )
}

export default App;