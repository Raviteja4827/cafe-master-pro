import { useEffect, useState } from "react";

export default function WaiterCreateOrder() {
    const [tableNo, setTableNo] = useState("");
    const [menu, setMenu] = useState([]);
    const [selectedItem, setSelectedItem] = useState("");
    const [qty, setQty] = useState(1);
    const [message, setMessage] = useState("");

    // Fetch Menu Items
    const fetchMenu = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/menu/all");
            const data = await res.json();
            setMenu(data);
        } catch (err) {
            setMessage("⚠ Unable to fetch menu!");
        }
    };

    useEffect(() => {
        fetchMenu();
    }, []);

    // Submit Order
    const submitOrder = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const order = { tableNo, itemName: selectedItem, quantity: qty };
            const res = await fetch("http://localhost:8080/api/orders/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(order),
            });
            const text = await res.text();
            setMessage("✔ " + text);

            // Reset after submit
            setQty(1);
            setSelectedItem("");
            setTableNo("");

        } catch (err) {
            setMessage("⚠ Failed to place order!");
        }
    };

    return (
        <div className="dashboard-box">
            <h1 className="dashboard-title">📝 Create Order</h1>

            {message && (
                <p style={{ color: message.startsWith("✔") ? "lime" : "red", fontWeight: "bold" }}>
                    {message}
                </p>
            )}

            <form onSubmit={submitOrder} style={{ display: "grid", gap: "10px", justifyItems: "center" }}>

                {/* Table Number */}
                <input
                    type="text"
                    placeholder="Enter Table No (e.g., T01)"
                    className="inputbox"
                    value={tableNo}
                    onChange={(e) => setTableNo(e.target.value)}
                    required
                />

                {/* Menu Selection */}
                <select
                    className="inputbox"
                    value={selectedItem}
                    onChange={(e) => setSelectedItem(e.target.value)}
                    required
                >
                    <option value="">Select Item</option>
                    {menu.map((m) => (
                        <option key={m.id} value={m.itemName}>
                            {m.itemName} - ₹{m.itemPrice}
                        </option>
                    ))}
                </select>

                {/* Quantity */}
                <input
                    type="number"
                    min="1"
                    max="20"
                    className="inputbox"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    placeholder="Qty"
                    required
                />

                <button className="submit" type="submit">➕ Add Order</button>
            </form>
        </div>
    );
}
