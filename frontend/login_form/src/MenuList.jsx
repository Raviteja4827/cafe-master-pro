import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MenuList() {
    const { category } = useParams(); // veg / nonveg / drinks / icecream
    const [menu, setMenu] = useState([]);
    const [search, setSearch] = useState("");
    const [qtyBoxShow, setQtyBoxShow] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [qty, setQty] = useState(1);
    const [msg, setMsg] = useState("");

    // Fetch menu by category
    const fetchMenu = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/menu/all");
            let data = await res.json();

            // Filter category matched items
            data = data.filter(
                (m) => m.category.toLowerCase() === category.toLowerCase()
            );
            setMenu(data);
        } catch (err) {
            setMsg("⚠ Unable to fetch menu!");
        }
    };

    useEffect(() => {
        fetchMenu();
    }, [category]);

    // Save order
    const saveOrder = async () => {
        try {
            const order = {
                tableNo: "T01", // For now fixed, we will update later
                itemName: selectedItem.itemName,
                quantity: qty
            };

            const res = await fetch("http://localhost:8080/api/orders/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(order)
            });

            const text = await res.text();
            setMsg("✔ " + text);
        } catch {
            setMsg("⚠ Failed to save!");
        }
        setQtyBoxShow(false);
        setQty(1);
    };

    return (
        <div className="dashboard-box">
            <h1 className="dashboard-title">🍽️ {category.toUpperCase()} MENU</h1>

            {/* Message */}
            {msg && (
                <p
                    style={{
                        color: msg.startsWith("✔") ? "lime" : "red",
                        fontWeight: "bold",
                        marginBottom: "10px"
                    }}
                >
                    {msg}
                </p>
            )}

            {/* Search Bar */}
            <input
                type="text"
                className="inputbox"
                placeholder="🔎 Search item..."
                style={{ width: "90%", marginBottom: "15px" }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Menu List filtered */}
            {menu
                .filter((m) => m.itemName.toLowerCase().includes(search.toLowerCase()))
                .map((m) => (
                    <div
                        key={m.id}
                        className="waiter-card"
                        style={{ margin: "10px auto" }}
                    >
                        <h3>
                            {m.itemName} - ₹{m.itemPrice}
                        </h3>
                        <button
                            className="submit"
                            style={{ width: "200px" }}
                            onClick={() => {
                                setSelectedItem(m);
                                setQtyBoxShow(true);
                            }}
                        >
                            ➕ Add Order
                        </button>
                    </div>
                ))}

            {/* Quantity Popup */}
            {qtyBoxShow && (
                <div
                    style={{
                        background: "rgba(0,0,0,0.8)",
                        position: "fixed",
                        top: "0",
                        left: "0",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }}
                >
                    <div
                        style={{
                            background: "#222",
                            padding: "20px",
                            borderRadius: "10px",
                            width: "300px",
                            textAlign: "center"
                        }}
                    >
                        <h3>Enter Quantity</h3>
                        <input
                            type="number"
                            min="1"
                            max="20"
                            className="inputbox"
                            value={qty}
                            onChange={(e) => setQty(e.target.value)}
                        />
                        <br />
                        <br />
                        <button
                            className="submit"
                            style={{ width: "120px" }}
                            onClick={saveOrder}
                        >
                            Save
                        </button>
                        <button
                            className="submit"
                            style={{ width: "120px", marginLeft: "5px" }}
                            onClick={() => setQtyBoxShow(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
