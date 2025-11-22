import { Link } from "react-router-dom";

export default function WaiterProfile() {
    // 👇 Later we can store name, login, totals here
    return (
        <div className="dashboard-box" style={{ textAlign: "center" }}>
            <h1 className="dashboard-title">👨‍🍳 Waiter Profile</h1>

            <div style={{ display: "grid", gap: "15px", justifyItems: "center" }}>

                <Link to="/categories"><button className="submit" style={{ width: "250px" }}>🛒 Take Order</button></Link>
                <Link to="/bill"><button className="submit" style={{ width: "250px" }}>🧾 View Bill</button></Link>
                <Link to="/update-waiter-password"><button className="submit" style={{ width: "250px" }}>🔐 Update Password</button></Link>

            </div>
        </div>
    );
}
