import { useState, useEffect } from "react";
import { getAvailableWorkers } from "../services/FarmerService.js";
import WorkerCard from "../components/WorkerCard.jsx";
function FarmerDashboard() {
    const [workers, setWorkers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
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
            {loading ? (
                <p>Loading workers...</p>
            ) : error ? (
                <p className="text-danger">{error}</p>
            ) : workers.length === 0 ? (
                <p>No available workers found.</p>
            ) : (
                workers.map((worker) => (
                    <WorkerCard key={worker.id} worker={worker} />
                ))
            )}
        </div>
    );
}

export default FarmerDashboard;