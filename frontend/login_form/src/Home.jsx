import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="home-wrapper">
            <div className="home-box">
                <h1 className="home-title gold-text">Demo Restaurant System</h1>

                <div className="home-buttons">
                    <Link to="/waiter-login">
                        <button className="btn-home">👨‍🍳 Waiter Login</button>
                    </Link>

                    <Link to="/waiter-register">
                        <button className="btn-home">🧑‍🍳 Waiter Registration</button>
                    </Link>

                    <Link to="/admin-login">
                        <button className="btn-home">🧑‍💼 Admin Login</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
