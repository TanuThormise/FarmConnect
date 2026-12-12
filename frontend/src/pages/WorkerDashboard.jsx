import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import { getWorkerProfile } from "../services/WorkerServices.js";
import WorkerProfile from '../components/WorkerProfile.jsx';
import AvailabilityCard from "../components/AvaibilityCard.jsx";
function WorkerDashboard() {
    const [worker, setWorker] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);
    const [showAvailability, setShowAvailability] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    useEffect(() => {
        const fetchWorkerProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                const data = await getWorkerProfile(token);
                setWorker(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchWorkerProfile();

    }, []);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };
    return <div className="container-fluid">
        <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4">
            <span className="navbar-brand fw-bold" style={{ color: "#2E7D32" }}>
                FarmConnect
            </span>
            <div className="ms-auto">
                <span className="me-3">
                    Welcome, {user?.full_name}
                </span>
                <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                    LogOut
                </button>
            </div>
        </nav>
        <div className="container py-4">
            <h2 className="fw-bold mb-2">
                Worker Dashboard
            </h2>
            <p className="text-muted">
                Manage your work, availability and bookings.
            </p>
            <div className="row g-4 mt-3">
                <div className="col-md-4">
                    <div className="card shadow-sm p-4">
                        <h5> My Profile</h5>
                        <p className="text-muted">
                            Manage your personal and work details.
                        </p>
                        <button className="btn btn-success" onClick={() => { console.log("fetch succs"); console.log(worker); setShowProfile(true) }}>
                            View Profile
                        </button>
                        <button className="btn btn-outline-success mt-2" onClick={() => navigate("/edit-worker-profile")}>
                            Edit Profile
                        </button>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm p-4">
                        <h5> Daily Avaibility </h5>
                        <p className="text-muted">
                            Update your avaibility Today
                        </p>
                        <button className="btn btn-success" onClick={() => setShowAvailability(true)}>
                            Update Availability
                        </button>
                       
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm p-4">
                        <h5>View Requests</h5>
                        <p className="text-muted">
                            View requests received from farmers.
                        </p>
                        <button className="btn btn-success">
                            View Requests
                        </button>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm p-4">
                        <h5>My Bookings</h5>
                        <p className="text-muted">
                            Track your confirmed work bookings.
                        </p>
                        <button className="btn btn-success">
                            View Bookings
                        </button>
                    </div>
                </div>
                {showProfile && worker && (
                    <div className="profile-modal-backdrop" onClick={() => setShowProfile(false)}>

                        <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header-custom">
                                <h5> My Worker Profile</h5>
                                <button
                                    className="close-btn"
                                    onClick={() => setShowProfile(false)}>                                    &times;
                                </button>
                            </div>
                            <WorkerProfile worker={worker} />
                        </div>
                    </div>
                )}
                {showAvailability && ( <div
                        className="profile-modal-backdrop"
                        onClick={() => setShowAvailability(false)}>
                        <div
                            className="profile-modal"
                            onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header-custom">
                                <h5>Manage Daily Availability</h5>
                                <button
                                    className="close-btn"
                                    onClick={() => setShowAvailability(false)}>
                                    &times;
                                </button>
                            </div>
                            <AvailabilityCard />
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
}
export default WorkerDashboard;