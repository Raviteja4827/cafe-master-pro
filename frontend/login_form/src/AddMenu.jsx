import { useState } from "react";

export default function AddMenu() {
    const [itemName, setItemName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("veg");
    const [availabilityStatus, setAvailabilityStatus] = useState("Available");
    const [message, setMessage] = useState("");

    const handleAdd = async (e) => {
        e.preventDefault();

        const menuItem = {
            itemName,
            description,
            price,
            category,
            availabilityStatus,
        };

        try {
            const res = await fetch("http://localhost:8080/api/menu/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(menuItem),
            });

            const msg = await res.text();
            setMessage(msg);

            if (res.status === 200) {
                setItemName("");
                setDescription("");
                setPrice("");
                setCategory("veg");
            }
        } catch {
            setMessage("⚠ Failed to Add Item!");
        }
    };

    return (
        <div className="dashboard-box">
            <h1 className="dashboard-title">➕ Add Menu Item</h1>

            {message && (
                <p
                    style={{
                        color: message.includes("Successfully") ? "lime" : "red",
                        fontWeight: "bold",
                    }}
                >
                    {message}
                </p>
            )}

            <form onSubmit={handleAdd} style={{ textAlign: "center" }}>

                <input
                    className="inputbox"
                    placeholder="Item Name"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    required
                    style={{ width: "90%" }}
                /><br /><br />

                <input
                    className="inputbox"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    style={{ width: "90%" }}
                /><br /><br />

                <input
                    className="inputbox"
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    style={{ width: "90%" }}
                /><br /><br />

                <select
                    className="inputbox"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    style={{ width: "90%" }}
                >
                    <option value="veg">Veg</option>
                    <option value="nonveg">Non-Veg</option>
                    <option value="drinks">Drinks</option>
                    <option value="icecream">Ice-Cream</option>
                </select><br /><br />

                <select
                    className="inputbox"
                    value={availabilityStatus}
                    onChange={(e) => setAvailabilityStatus(e.target.value)}
                    style={{ width: "90%" }}
                >
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                </select><br /><br />

                <button type="submit" className="submit" style={{ width: "200px" }}>
                    ➕ Add Item
                </button>
            </form>
        </div>
    );
}
