import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
    const [waiters, setWaiters] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchPendingWaiters();
    }, []);

    // Fetch Pending Waiters
    const fetchPendingWaiters = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/admin/pending-waiters");
            const data = await response.json();
            setWaiters(data);
        } catch {
            setMessage("⚠ Unable to fetch waiters.");
        }
    };

    // Approve Waiter
    const approveWaiter = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/admin/approve/${id}`, {
                method: "PUT",
            });
            const text = await response.text();
            setMessage("✔ " + text);
            fetchPendingWaiters();
        } catch {
            setMessage("⚠ Failed to approve!");
        }
    };

    // Reject Waiter
    const rejectWaiter = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/admin/reject/${id}`, {
                method: "PUT",
            });
            const text = await response.text();
            setMessage("❌ " + text);
            fetchPendingWaiters();
        } catch {
            setMessage("⚠ Failed to reject!");
        }
    };

    return (
        <div className="dashboard-box">
            <h1 className="dashboard-title">🧑‍💼 Admin Dashboard</h1>

            {/* Action Buttons */}
            <div style={{ marginBottom: "20px", textAlign: "center" }}>
                <Link to="/add-menu">
                    <button className="submit" style={{ width: "220px", marginRight: "15px" }}>
                        🍽️ Add Menu Item
                    </button>
                </Link>

                <button className="submit" style={{ width: "220px" }}>
                    🔐 Approve Waiters
                </button>
            </div>

            <h2 style={{ color: "aqua", textAlign: "center", marginBottom: "10px" }}>
                Pending Waiters
            </h2>

            {/* Message */}
            {message && (
                <p
                    style={{
                        color: message.includes("✔") ? "lime" : "red",
                        fontWeight: "bold",
                        textAlign: "center",
                        marginBottom: "10px",
                    }}
                >
                    {message}
                </p>
            )}

            {/* Pending Waiters List */}
            <div className="cards-container">
                {waiters.length === 0 ? (
                    <h3 style={{ color: "yellow" }}>🎉 No Pending Waiters!</h3>
                ) : (
                    waiters.map((w) => (
                        <div className="waiter-card" key={w.id}>
                            <h3>👤 {w.name}</h3>
                            <p>📧 {w.email}</p>
                            <p>📱 {w.mobile}</p>
                            <p>Status: <b style={{ color: "orange" }}>{w.status}</b></p>

                            <button className="card-btn approve-btn" onClick={() => approveWaiter(w.id)}>
                                ✔ Approve
                            </button>
                            <button className="card-btn reject-btn" onClick={() => rejectWaiter(w.id)}>
                                ❌ Reject
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
