import { useState } from "react";

const DEMO_EMAIL = "partner101@gmail.com";
const DEMO_PASSWORD = "123456";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stops the page from reloading

    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      onLogin(email);
    } else {
      setError("Wrong email or password.");
    }
  };

  return (
    <div className="login-wrap">
      <form className="card login-card" onSubmit={handleSubmit}>
        <h1>🛵 Delivery Partner Login</h1>
        <p className="muted">Sign in to see your orders and earnings</p>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <div className="pw-row">
          <input
            type={show ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" className="chip" onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn">Login</button>

        <p className="muted hint">
          Demo account: <b>partner101@gmail.com</b> / <b>123456</b>
        </p>
      </form>
    </div>
  );
}