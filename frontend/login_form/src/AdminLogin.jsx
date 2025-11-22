import { useState } from "react";
import { useNavigate } from "react-router-dom";  // 👈 ADD THIS

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();  // 👈 ADD THIS

    const handleLogin = async (e) => {
        e.preventDefault(); // to stop page refresh
        setMessage("");

        try {
            const response = await fetch("http://localhost:8080/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const text = await response.text(); // backend returns String

            if (response.status === 200) {
                setMessage(text);

                if (text.includes("Welcome")) {  // 👈 SUCCESS CHECK
                    setTimeout(() => {
                        navigate("/admin-dashboard");  // 👈 REDIRECT
                    }, 1000);
                }

            } else {
                setMessage(text);
            }

        } catch (err) {
            setMessage("Server not responding.");
        }
    };

    return (
        <>
            <h1 className="header">Admin Login</h1>

            <form onSubmit={handleLogin}>
                <div className="container">
                    <h2 className="input-box-names">
                        Email ID <br />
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
                                color: message.includes("Welcome") ? "lime" : "red",
                                fontWeight: "bold",
                                marginTop: "10px"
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
