import Login from "./Login";
import { useState, useMemo } from "react";
import { initialOrders, weekly, baseEarnings } from "./data";

const FILTERS = ["All", "Pending", "Picked Up", "Delivered"];
const NEXT = { Pending: "Picked Up", "Picked Up": "Delivered" };
const BTN = { Pending: "Mark Picked Up", "Picked Up": "Mark Delivered" };

function StatCard({ label, value, icon }) {
  return (
    <div className="card stat">
      <span className="icon">{icon}</span>
      <div>
        <p className="muted">{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function OrderCard({ order, onAdvance }) {
  const cls = order.status.replace(" ", "").toLowerCase();
  return (
    <div className="order">
      <div className="order-top">
        <strong>{order.id}</strong>
        <span className={`badge ${cls}`}>{order.status}</span>
      </div>
      <p>{order.customer}</p>
      <p className="muted">📍 {order.address} · {order.distance} km · {order.time}</p>
      <div className="order-bottom">
        <span className="payout">₹{order.payout}</span>
        {NEXT[order.status] && (
          <button className="btn" onClick={() => onAdvance(order.id)}>{BTN[order.status]}</button>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value, suffix = "%", percent }) {
  return (
    <div className="metric">
      <div className="metric-head">
        <span>{label}</span>
        <strong>{value}{suffix}</strong>
      </div>
      <div className="bar"><div style={{ width: `${percent}%` }} /></div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));

  const handleLogin = (email) => {
    localStorage.setItem("user", email);
    setUser(email);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [online, setOnline] = useState(true);

  const advance = (id) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: NEXT[o.status] } : o)));

  const visible = useMemo(
    () =>
      orders.filter(
        (o) =>
          (filter === "All" || o.status === filter) &&
          (o.id + o.customer).toLowerCase().includes(query.toLowerCase())
      ),
    [orders, filter, query]
  );

  const delivered = orders.filter((o) => o.status === "Delivered");
  const active = orders.length - delivered.length;
  const todayEarnings = delivered.reduce((s, o) => s + o.payout, 0);
  const days = weekly.map((d, i) => (i === 6 ? { ...d, amount: todayEarnings } : d));
  const max = Math.max(...days.map((d) => d.amount), 1);
  if (!user) return <Login onLogin={handleLogin} />;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>🛵 Delivery Dashboard</h1>
          <p className="muted">Welcome back, Partner</p>
        </div>
        <button className={`toggle ${online ? "on" : ""}`} onClick={() => setOnline(!online)}>
          <span className="dot" /> {online ? "Online" : "Offline"}
        </button>
          <button className="logout" onClick={handleLogout}>Logout</button>
    
      </header>

      <section className="stats">
        <StatCard icon="💰" label="Today's Earnings" value={`₹${todayEarnings}`} />
        <StatCard icon="📦" label="Active Orders" value={active} />
        <StatCard icon="✅" label="Delivered" value={delivered.length} />
        <StatCard icon="⭐" label="Rating" value="4.8" />
      </section>

      <main className="layout">
        <section className="card">
          <h3>Current Orders</h3>
          <div className="toolbar">
            <input
              placeholder="Search order ID or customer..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="chips">
              {FILTERS.map((f) => (
                <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="orders">
            {visible.length ? (
              visible.map((o) => <OrderCard key={o.id} order={o} onAdvance={advance} />)
            ) : (
              <p className="muted center">No orders found.</p>
            )}
          </div>
        </section>

        <aside className="side">
          <section className="card">
            <h3>Weekly Earnings</h3>
            <div className="chart">
              {days.map((d) => (
                <div key={d.day} className="col">
                  <span className="amt">₹{d.amount}</span>
                  <div className="column" style={{ height: `${(d.amount / max) * 100}%` }} />
                  <span className="muted">{d.day}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Performance</h3>
            <Metric label="On-time Delivery" value={94} percent={94} />
            <Metric label="Acceptance Rate" value={88} percent={88} />
            <Metric label="Customer Rating" value={4.8} suffix=" / 5" percent={96} />
            <Metric label="Avg Delivery Time" value={28} suffix=" min" percent={70} />
          </section>
        </aside>
      </main>
    </div>
  );
}
