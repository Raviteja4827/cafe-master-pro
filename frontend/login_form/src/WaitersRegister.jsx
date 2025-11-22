import { useState } from "react";

export default function WaiterRegister() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mobile, setMobile] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8080/api/waiters/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password, mobile }),
            });

            const text = await response.text();

            if (response.status === 200) {
                setMessage("✔ " + text);
            } else {
                setMessage("❌ " + text);
            }

        } catch (err) {
            setMessage("⚠ Server Not Responding!");
        }
        setLoading(false);
    };

    return (
        <>
            <h1 className="header">Waiter Registration</h1>

            <form onSubmit={handleRegister}>
                <div className="container">

                    <h2 className="input-box-names">
                        Name <br />
                        <input
                            type="text"
                            className="inputbox"
                            placeholder="Enter Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </h2>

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

                    <h2 className="input-box-names">
                        Mobile Number <br />
                        <input
                            type="tel"
                            className="inputbox"
                            placeholder="Enter Mobile Number"
                            maxLength="10"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            required
                        />
                    </h2>

                    <button type="submit" className="submit" disabled={loading}>
                        {loading ? "Please Wait..." : "Register"}
                    </button>

                    {message && (
                        <p
                            style={{
                                color: message.includes("✔") ? "lime" : "red",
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
