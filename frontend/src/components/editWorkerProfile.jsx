import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getWorkerProfile, updateWorkerProfile } from "../services/WorkerServices.js";
function EditWorkerProfile() {
    const navigate=useNavigate();
    const [worker, setWorker] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");
    const [formData, setFormData] = useState({
        village: "",
        work_type: "",
        experience: "",
        daily_wage: "",
        description: ""
    });
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            setError("");
            setSuccess("");
            const token = localStorage.getItem("token");
            const updatedData = {
                ...formData,
                experience: Number(formData.experience),
                daily_wage: Number(formData.daily_wage)
            };
            await updateWorkerProfile(token, updatedData);
            setSuccess("Profile updated successfully!");
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                const data = await getWorkerProfile(token);
                setWorker(data);
                setFormData({
                    village: data.village || "",
                    work_type: data.work_type || "",
                    experience: data.experience ?? 0,
                    daily_wage: data.daily_wage ?? "",
                    description: data.description || ""
                });
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, []);
    if (loading) {
        return <p>Loading profile...</p>;
    }
    if (error) {
        return <p className="text-danger">{error}</p>;
    }

    return (
        <div className="min-vh-100 bg-light">

            {/* Navbar */}
            <nav className="navbar bg-white shadow-sm sticky-top px-3">
                <div className="container">
                    <span className="navbar-brand fw-bold fs-3 text-success">
                        🌱 FarmConnect
                    </span>

                    <button
                        className="btn btn-outline-success"
                        onClick={() => navigate("/WorkerDashboard")}
                    >
                        ← Back to Dashboard
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container py-5">

                <div className="text-center mb-4">
                    <p className="text-success fw-semibold mb-1">
                        WORKER PROFILE
                    </p>

                    <h2 className="fw-bold">
                        Edit Your Profile
                    </h2>

                    <p className="text-muted">
                        Keep your information updated so farmers can find you easily.
                    </p>
                </div>

                {/* Form Card */}
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-md-10">

                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4 p-md-5">

                                {success && (
                                    <div className="alert alert-success">
                                        {success}
                                    </div>
                                )}

                                {error && (
                                    <div className="alert alert-danger">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">
                                            Village
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            placeholder="Enter your village"
                                            value={formData.village}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    village: e.target.value
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">
                                            Work Type
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            placeholder="e.g. Harvesting, Farming"
                                            value={formData.work_type}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    work_type: e.target.value
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Experience (Years)
                                            </label>

                                            <input
                                                type="number"
                                                min="0"
                                                className="form-control form-control-lg"
                                                placeholder="Enter experience"
                                                value={formData.experience}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        experience: e.target.value
                                                    })
                                                }
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">
                                                Daily Wage (₹)
                                            </label>

                                            <input
                                                type="number"
                                                min="1"
                                                className="form-control form-control-lg"
                                                placeholder="Enter daily wage"
                                                value={formData.daily_wage}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        daily_wage: e.target.value
                                                    })
                                                }
                                            />
                                        </div>

                                    </div>

                                    <div className="mt-4 mb-4">
                                        <label className="form-label fw-semibold">
                                            About Your Work
                                        </label>

                                        <textarea
                                            className="form-control"
                                            rows="4"
                                            placeholder="Describe your agricultural skills and experience..."
                                            value={formData.description}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    description: e.target.value
                                                })
                                            }
                                        />
                                    </div>

                                    <hr className="my-4" />

                                    <div className="d-flex flex-column flex-sm-row gap-3">

                                        <button
                                            type="submit"
                                            className="btn btn-success btn-lg flex-fill"
                                            disabled={saving}
                                        >
                                            {saving ? "Saving..." : "Save Changes"}
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary btn-lg flex-fill"
                                            onClick={() => navigate("/WorkerDashboard")}
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );

};
export default EditWorkerProfile;