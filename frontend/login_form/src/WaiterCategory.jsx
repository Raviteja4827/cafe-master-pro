import { Link } from "react-router-dom";

export default function WaiterCategory() {
    return (
        <div className="dashboard-box" style={{ textAlign: "center" }}>
            <h1 className="dashboard-title">🍽️ Select Category</h1>

            <div style={{ display: "grid", gap: "15px", justifyItems: "center" }}>

                <Link to="/menu/veg" style={{ textDecoration: "none" }}>
                    <button className="submit" style={{ width: "250px" }}>🥗 Veg</button>
                </Link>

                <Link to="/menu/nonveg" style={{ textDecoration: "none" }}>
                    <button className="submit" style={{ width: "250px" }}>🍗 Non-Veg</button>
                </Link>

                <Link to="/menu/drinks" style={{ textDecoration: "none" }}>
                    <button className="submit" style={{ width: "250px" }}>🥤 Drinks</button>
                </Link>

                <Link to="/menu/icecream" style={{ textDecoration: "none" }}>
                    <button className="submit" style={{ width: "250px" }}>🍨 Ice Creams</button>
                </Link>

            </div>
        </div>
    );
}
