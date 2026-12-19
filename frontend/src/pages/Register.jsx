import { useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL;
function Register() {
    const [role, setRole] = useState("farmer");
    const [formData, setFormData] = useState({
        full_name: "", email: "", password: "", phone: "", gender: "", village: "", work_type: "", experience: "", daily_wage: "", description: ""
    });
    const [message, setMessage] = useState("");
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData, [name]: value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_URL}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...formData,
                    role
                })
            });
            const data = await response.json();
            console.log(data);
            if (!response.ok) {
                throw new Error(data.message || "registration failed");
            }
            setMessage("Registration successfull !");

        } catch (error) {
            setMessage(error.message);
        }
    };
    return (<div className="container py-3">
        <div className="row justify-content-center">
            <div className="col-md-7 col-lg-6">
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-success">🌿 FarmConnect</h2>
                    <h4 className="mt-3">Create Your Account</h4>
                    <p className="text-muted">Join our Farming Community</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <label className="form-label mb-3">Register As</label>
                    <select className="form-select mb-3" value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="farmer">Farmer</option>
                        <option value="worker">Worker</option>
                    </select>
                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text" name="full_name" className="form-control" placeholder="Enter Your Full Name:" value={formData.full_name} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className="form-control" placeholder="Enter Your Email:" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={handleChange}
                            minLength="8"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            className="form-control"
                            placeholder="Enter phone number"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Gender
                        </label>

                        <select
                            name="gender"
                            className="form-select"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                    {role === "worker" && (<>
                        <hr />
                        <h5 className="text-success mb-3"> Worker Details </h5>
                        <div className="mb-3">
                            <label className="form-label">
                                Village
                            </label>
                            <input
                                type="text"
                                name="village"
                                className="form-control"
                                placeholder="Enter your village"
                                value={formData.village}
                                onChange={handleChange}
                                required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">
                                Work Type
                            </label>
                            <input
                                type="text"
                                name="work_type"
                                className="form-control"
                                placeholder="e.g. Harvesting, Farming"
                                value={formData.work_type}
                                onChange={handleChange}
                                required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">
                                Experience (Years)
                            </label>
                            <input
                                type="number"
                                name="experience"
                                className="form-control"
                                min="0"
                                value={formData.experience}
                                onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">
                                Daily Wage (₹)
                            </label>
                            <input
                                type="number"
                                name="daily_wage"
                                className="form-control"
                                min="0"
                                placeholder="Enter daily wage"
                                value={formData.daily_wage}
                                onChange={handleChange}
                                required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">   About Your Work</label>
                            <textarea
                                name="description"
                                className="form-control"
                                rows="3"
                                placeholder="Describe your work experience"
                                value={formData.description}
                                onChange={handleChange} />
                        </div>
                    </>
                    )}
                    <button
                        type="submit"
                        className="btn btn-success w-100 py-2 fw-semibold mt-3">
                        Create Account
                    </button>
                    {message && (
                        <div className="alert alert-info mt-3">{message}</div>
                    )}
                </form>
                <p className="text-center mt-4 mb-0">
                    Already have an account?{" "}
                    <a href="/login" className="text-success fw-semibold">Login</a>
                </p>
            </div>
        </div>
    </div>
    )

}
export default Register;
