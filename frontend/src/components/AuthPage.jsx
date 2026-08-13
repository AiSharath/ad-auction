import { useState, useEffect } from "react";
import "./AuthPage.css";

const API_BASE_URL = "http://localhost:5000/api/bidders";

function AuthPage({ onAuthenticated }) {
  const [role, setRole] = useState("bidder");
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("adAuctionUser");
    if (!saved) return;

    try {
      const user = JSON.parse(saved);
      if (user && user.token) {
        onAuthenticated(user);
      }
    } catch (error) {
      localStorage.removeItem("adAuctionUser");
    }
  }, [onAuthenticated]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint =
        mode === "login"
          ? role === "bidder"
            ? "/login"
            : "/login-seller"
          : role === "bidder"
            ? "/register"
            : "/register-seller";

      const payload =
        role === "bidder"
          ? {
              name: form.name,
              email: form.email,
              password: form.password,
              bidAmount: 0,
              budget: 0,
            }
          : {
              name: form.name,
              email: form.email,
              password: form.password,
              company: form.company,
            };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      const userSession = {
        token: data.token,
        user: data.user,
      };

      localStorage.setItem("adAuctionUser", JSON.stringify(userSession));
      onAuthenticated(userSession);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="brand">Ad Auction</span>
          <h1>{mode === "login" ? "Welcome back" : "Create account"}</h1>
        </div>

        <div className="role-switcher" role="tablist" aria-label="Select account type">
          <button
            type="button"
            className={role === "bidder" ? "role-btn active" : "role-btn"}
            onClick={() => setRole("bidder")}
          >
            Bidder
          </button>
          <button
            type="button"
            className={role === "seller" ? "role-btn active" : "role-btn"}
            onClick={() => setRole("seller")}
          >
            Seller
          </button>
        </div>

        <div className="mode-switcher">
          <button
            type="button"
            className={mode === "login" ? "mode-btn active" : "mode-btn"}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "mode-btn active" : "mode-btn"}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "register" && (
            <label>
              <span>{role === "bidder" ? "Full name" : "Company or name"}</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder={role === "bidder" ? "Jane Doe" : "Acme Ads"}
                required
              />
            </label>
          )}

          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </label>

          {role === "seller" && mode === "register" && (
            <label>
              <span>Company</span>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Your company name"
              />
            </label>
          )}

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
