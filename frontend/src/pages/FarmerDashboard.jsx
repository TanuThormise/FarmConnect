import { useState, useEffect } from "react";
import { getAvailableWorkers, getFarmerRequests } from "../services/FarmerService.js";
import WorkerCard from "../components/WorkerCard.jsx";
function FarmerDashboard() {
    const [workers, setWorkers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [requests, setRequests] = useState([]);
    const [showRequests, setShowRequests] = useState(false);
    const [loadingRequests, setLoadingRequests] = useState(false);
    const [requestError, setRequestError] = useState("");
    const fetchFarmerRequests = async () => {
        try {
            setLoadingRequests(true);
            setRequestError("");
            const token = localStorage.getItem("token");
            const data = await getFarmerRequests(token);
            setRequests(data.requests);
        } catch (error) {
            setRequestError(error.message);
        } finally {
            setLoadingRequests(false);
        }
    };
    const [filters, setFilters] = useState({
        village: "",
        date: "",
        gender: "Both",
        work_type: ""
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({
            ...filters,
            [name]: value
        });
    };
    const handleSearch = async () => {
        try {
            setLoading(true);
            setError("");
            const token = localStorage.getItem("token");
            const data = await getAvailableWorkers(token, filters);
            setWorkers(data.workers);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        const fetchWorkers = async () => {
            try {
                const token = localStorage.getItem("token");
                const data = await getAvailableWorkers(token);
                setWorkers(data.workers);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchWorkers();
    }, []);
    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <p className="text-success fw-semibold mb-1">
                        FARMER DASHBOARD
                    </p>
                    <h2 className="fw-bold mb-2">
                        Find Agricultural Workers 🌱
                    </h2>
                    <p className="text-muted mb-0">
                        Discover available workers and connect with them easily.
                    </p>
                </div>
                <div>
                    <button
                        className="btn btn-outline-success px-4 py-2"
                        onClick={() => {
                            setShowRequests(true);
                            fetchFarmerRequests();
                        }}>
                        📋 My Requests
                    </button>
                </div>
            </div>
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                    <div className="mb-4">
                        <h5 className="fw-bold mb-1">🔍 Search Workers</h5>
                        <p className="text-muted mb-0">
                            Filter workers according to your agricultural requirements.
                        </p>
                    </div>
                    <div className="row g-3">
                        <div className="col-lg-3 col-md-6">
                            <label className="form-label fw-semibold">Village</label>
                            <input
                                type="text"
                                name="village"
                                className="form-control"
                                placeholder="Enter village"
                                value={filters.village}
                                onChange={handleChange} />
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <label className="form-label fw-semibold">Available Date</label>
                            <input
                                type="date"
                                name="date"
                                className="form-control"
                                value={filters.date}
                                onChange={handleChange} />
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <label className="form-label fw-semibold">Gender</label>
                            <select
                                name="gender"
                                className="form-select"
                                value={filters.gender}
                                onChange={handleChange}>
                                <option value="Both">Both</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <label className="form-label fw-semibold">Work Type</label>
                            <input
                                type="text"
                                name="work_type"
                                className="form-control"
                                placeholder="e.g. Harvesting"
                                value={filters.work_type}
                                onChange={handleChange} />
                        </div>
                    </div>
                    <div className="mt-4">
                        <button
                            className="btn btn-success px-4 py-2"
                            onClick={handleSearch}
                            disabled={loading}>

                            {loading ? "Searching..." : "🔍 Search Workers"}
                        </button>
                    </div>
                </div>
            </div>
            {showRequests && (
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="fw-bold mb-0">📋 My Requests</h5>

                            <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => setShowRequests(false)}
                            >
                                Close
                            </button>
                        </div>

                        {loadingRequests ? (
                            <p>Loading requests...</p>
                        ) : requestError ? (
                            <p className="text-danger">{requestError}</p>
                        ) : requests.length === 0 ? (
                            <p className="text-muted">You haven't sent any requests yet.</p>
                        ) : (
                            requests.map((request) => (
                                <div
                                    className="border rounded-3 p-3 mb-3"
                                    key={request.request_id}
                                >
                                    <h6 className="fw-bold">{request.worker_name}</h6>
                                    <p className="mb-1">
                                        <strong>Village:</strong> {request.village}
                                    </p>
                                    <p className="mb-1">
                                        <strong>Work:</strong> {request.work_description}
                                    </p>
                                    <p className="mb-1">
                                        <strong>Offered Wage:</strong> ₹{request.offered_wage}
                                    </p>
                                    <p className="mb-1">
                                        <strong>Status:</strong> {request.status}
                                    </p>

                                    {request.status === "accepted" && request.worker_phone && (
                                        <p className="mt-2 mb-0">
                                            <strong>Worker Phone:</strong> {request.worker_phone}
                                        </p>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
            {loading ? (
                <p>Loading workers...</p>
            ) : error ? (
                <p className="text-danger">{error}</p>
            ) : workers.length === 0 ? (
                <p>No available workers found.</p>
            ) : (<div className="row">
                <div className="row g-4">
                    {workers.map((worker) => (
                        <div className="col-lg-4 col-md-6" key={worker.worker_id}>
                            <WorkerCard
                                worker={worker}
                                selectedDate={filters.date}
                            />
                        </div>
                    ))}
                </div>
            </div>
            )}

        </div>);
}
export default FarmerDashboard;