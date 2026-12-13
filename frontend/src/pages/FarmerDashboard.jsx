import { useState, useEffect } from "react";
import { getAvailableWorkers } from "../services/FarmerService.js";
import WorkerCard from "../components/WorkerCard.jsx";
function FarmerDashboard() {
    const [workers, setWorkers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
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
        <div className="container mt-4">
            <h2>Find Agricultural Workers</h2>
            <div className="row mb-3">
                {/* Village */}
                <div className="col-md-3">
                    <label className="form-label">Village</label>
                    <input
                        type="text"
                        name="village"
                        className="form-control"
                        placeholder="Enter village"
                        value={filters.village}
                        onChange={handleChange} />
                </div>
                {/* Date */}
                <div className="col-md-3">
                    <label className="form-label">Available Date</label>
                    <input
                        type="date"
                        name="date"
                        className="form-control"
                        value={filters.date}
                        onChange={handleChange} />
                </div>
                {/* Gender */}
                <div className="col-md-3">
                    <label className="form-label">Gender</label>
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
                {/* Work Type */}
                <div className="col-md-3">
                    <label className="form-label">Work Type</label>
                    <input
                        type="text"
                        name="work_type"
                        className="form-control"
                        placeholder="e.g. Harvesting"
                        value={filters.work_type}
                        onChange={handleChange} />

                </div>
                <div className="mt-3 mb-4">
                    <button
                        className="btn btn-success"
                        onClick={handleSearch}
                        disabled={loading}>
                        {loading ? "Searching..." : "Search Workers"}
                    </button>
                </div>
            </div>
            {loading ? (
                <p>Loading workers...</p>
            ) : error ? (
                <p className="text-danger">{error}</p>
            ) : workers.length === 0 ? (
                <p>No available workers found.</p>
            ) : (<div className="row">
                {workers.map((worker) => (
                    <div className="col-lg-4 col-md-6 mb-4" key={worker.id}>
                        <WorkerCard worker={worker} selectedDate={filters.date} />
                    </div>
                ))}
            </div>
            )} </div>);
}
export default FarmerDashboard;