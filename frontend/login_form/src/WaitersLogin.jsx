import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function WaitersLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await fetch("http://localhost:8080/api/waiters/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const text = await response.text();
            setMessage(text);

            if (response.status === 200 && text.includes("Welcome")) {
                setTimeout(() => {
                    navigate("/categories");
                }, 1000);
            }

        } catch (err) {
            setMessage("⚠ Server not responding!");
        }
    };

    return (
        <>
            <h1 className="header">Waiter Login</h1>

            <form onSubmit={handleLogin}>
                <div className="container">
                    <h2 className="input-box-names">
                        Email <br />
                        <input
                            type="email"
                            className="inputbox"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </h2>

                    <h2 className="input-box-names">
                        Password <br />
                        <input
                            type="password"
                            className="inputbox"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </h2>

                    <button type="submit" className="submit">Login</button>

                    {message && (
                        <p
                            style={{
                                color: message.includes("Welcome")
                                    ? "lime"
                                    : message.toLowerCase().includes("pending")
                                        ? "yellow"
                                        : "red",
                                fontWeight: "bold",
                                marginTop: "10px",
                            }}
                        >
                            {message}
                        </p>
                    )}
                </div>
            </form>
        </>
    );
}
