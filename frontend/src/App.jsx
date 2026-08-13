import { useState } from "react";
import BidderList from "./components/bidderList.jsx";
import Bid from "./components/Bid.jsx";
import RightPane from "./components/RightPane.jsx";
import LeftPane from "./components/LeftPane.jsx";
import AuthPage from "./components/AuthPage.jsx";
import "./components/App.css";

function App() {
  const [session, setSession] = useState(() => {
    const saved = localStorage.getItem("adAuctionUser");
    if (!saved) return null;

    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem("adAuctionUser");
      return null;
    }
  });

  const handleAuthenticated = (userSession) => {
    setSession(userSession);
  };

  const handleLogout = () => {
    localStorage.removeItem("adAuctionUser");
    setSession(null);
  };

  if (!session || !session.token) {
    return <AuthPage onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="app-layout">
      <header className="topbar">
        <div>
          <span className="topbar-label">Signed in as</span>
          <strong>{session.user?.name}</strong>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>
      <main className="app-shell">
        <LeftPane />
        <BidderList />
        <RightPane />
      </main>
      <Bid />
    </div>
  );
}

export default App;