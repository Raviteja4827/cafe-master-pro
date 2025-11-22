import { useEffect, useState } from "react";

export default function BillPage() {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);

    const fetchOrders = async () => {
        const res = await fetch("http://localhost:8080/api/orders/all");
        const data = await res.json();
        setItems(data);

        let sum = 0;
        data.forEach((i) => sum += i.itemPrice * i.quantity); // if itemPrice exists
        setTotal(sum);
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="dashboard-box">
            <h1 className="dashboard-title">🧾 Bill Details</h1>

            {items.length === 0 ? (
                <h3 style={{ color: "yellow" }}>No items added!</h3>
            ) : (
                <>
                    <table style={{ width: "100%", color: "white", marginTop: "10px" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid darkblue" }}>
                                <th>#</th>
                                <th>Item</th>
                                <th>Qty</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((i, idx) => (
                                <tr key={idx} style={{ textAlign: "center", borderBottom: "1px solid #333" }}>
                                    <td>{idx + 1}</td>
                                    <td>{i.itemName}</td>
                                    <td>{i.quantity}</td>
                                    <td>₹{i.itemPrice * i.quantity}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <h2 style={{ color: "lime", marginTop: "15px" }}>Total: ₹{total}</h2>
                </>
            )}
        </div>
    );
}
