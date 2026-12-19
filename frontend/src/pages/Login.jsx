import { useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL;
import { useNavigate, Link } from 'react-router-dom';
function Login() {
    const navigate = useNavigate();
    const [formdata, setFormData] = useState({
        "email": "",
        "password": ""
    });
    const [message, setMessage] = useState("");
    const handelChange = (e) => {
        setFormData({
            ...formdata, [e.target.name]: e.target.value
        });
    };
    const handelSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(formdata)
            });
            const data = await response.json();
            if (!response.ok) {
                setMessage(data.message || "Login failed");
                return;
            }
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            if (data.user.role === "farmer") {
                navigate("/FarmerDashboard");
            } else {
                navigate("/WorkerDashboard");
            }

        } catch (error) {
            setMessage("unable to connect server");
        }
    };
    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card shadow p-4" style={{ width: "400px" }}>
                <h2 className="text-center mb-2" style={{ color: "#2E7D32" }}>
                    FarmConnect
                </h2>
                <p className="text-center text-muted mb-4">
                    Login to your account
                </p>
                {message && (
                    <div className="alert alert-danger">
                        {message}
                    </div>
                )}
                <form onSubmit={handelSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={formdata.email}
                            onChange={handelChange}
                            autoComplete="username"
                            required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={formdata.password}
                            onChange={handelChange}
                            autoComplete="current-password"
                            required />
                    </div>
                    <button
                        type="submit"
                        className="btn w-100 text-white"
                        style={{ backgroundColor: "#2E7D32" }}>
                        Login
                    </button>
                </form>
                <p className="text-center mt-3 mb-0">
                    Don't have an account?{" "}
                    <Link to="/register" style={{ color: "#2E7D32" }}>
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
export default Login;
