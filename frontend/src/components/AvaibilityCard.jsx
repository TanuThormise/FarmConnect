import { useState, useEffect } from 'react';
import { getWorkerAvailability, updateWorkerAvailability } from "../services/WorkerServices.js";
function AvailabilityCard() {
    const [status, setStatus] = useState("unavailable");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        const fetchAvailability = async () => {
            try {
                const token = localStorage.getItem("token");
                const data = await getWorkerAvailability(token);
                setStatus(data.availability.status);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchAvailability();
    }, []);
    const handleAvailability = async (newStatus) => {
        try {
            setError("");
            setLoading(true);
            const token = localStorage.getItem("token");
            const data = await updateWorkerAvailability(token, newStatus);
            setStatus(data.availability.status);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="card shadow-sm p-4">
            <h4>My Daily Availability</h4>
            {loading ? (
                <p>Loading availability...</p>
            ) : error ? (<p className="text-danger">{error}</p>) : (<p> Today's Status: <strong>{status}</strong></p>
            )}
            <div className="d-flex gap-2">
                <button
                    className="btn btn-success"
                    onClick={() => handleAvailability("available")}
                    disabled={loading}>
                    Available
                </button>
                <button
                    className="btn btn-danger"
                    onClick={() => handleAvailability("unavailable")}
                    disabled={loading}>
                    Unavailable
                </button>
            </div>
        </div>
    )
}
export default AvailabilityCard;