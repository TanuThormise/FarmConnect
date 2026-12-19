import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import { getWorkerProfile, rejectWorkRequest, getWorkerRequests, acceptWorkRequest } from "../services/WorkerServices.js";
import WorkerProfile from '../components/WorkerProfile.jsx';
import AvailabilityCard from "../components/AvaibilityCard.jsx";
function WorkerDashboard() {
    const [worker, setWorker] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);
    const [showAvailability, setShowAvailability] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [requests, setRequests] = useState([]);
    const [requestLoading, setRequestLoading] = useState(true);
    const [requestError, setRequestError] = useState("");
    const [showRequests, setShowRequests] = useState(false);
    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const token = localStorage.getItem("token");
                const data = await getWorkerRequests(token);
                setRequests(data.requests);
            } catch (error) {
                setRequestError(error.message);
            } finally {
                setRequestLoading(false);
            }
        };
        fetchRequests();
    }, []);
    const handleAcceptRequest = async (requestId) => {
        try {
            const token = localStorage.getItem("token");
            const data = await acceptWorkRequest(token, requestId);
            alert(data.message);
            // Update the request status in React
            setRequests((prevRequests) =>
                prevRequests.map((request) =>
                    request.id === requestId
                        ? { ...request, status: "accepted" }
                        : request
                )
            );
        } catch (error) {
            alert(error.message);
        }
    };
    const handleRejectRequest = async (requestId) => {
        try {
            const token = localStorage.getItem("token");
            const data = await rejectWorkRequest(token, requestId);
            alert(data.message);
            setRequests((prevRequests) =>
                prevRequests.map((request) =>
                    request.id === requestId
                        ? { ...request, status: "rejected" }
                        : request
                )
            );
        } catch (error) {
            alert(error.message);
        }
    };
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
        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top px-3">
            <div className="container-fluid">

                <span className="navbar-brand fw-bold fs-3 text-success">
                    🌱 FarmConnect
                </span>

                <div className="ms-auto d-flex align-items-center gap-3">

                    <span className="text-muted fw-semibold">
                        Welcome, {user?.full_name}
                    </span>

                    <button
                        className="btn btn-outline-danger btn-sm px-3"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>
            </div>
        </nav>
        <div className="container py-4">
            <div className="mb-4">
                <p className="text-success fw-semibold mb-1">
                    WORKER DASHBOARD
                </p>
                <h2 className="fw-bold mb-2">
                    Welcome, {user?.full_name} 🌱
                </h2>
                <p className="text-muted mb-0">
                    Manage your profile, update your daily availability
                    and respond to farmer requests.
                </p>
            </div>
            <div className="row g-4 mt-3">
                {/* My Profile */}
                <div className="col-lg-4 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                        <div className="mb-3 fs-2">👤</div>
                        <h5 className="fw-bold">My Profile</h5>
                        <p className="text-muted">
                            Manage your personal information and agricultural work details.
                        </p>
                        <button
                            className="btn btn-success mt-auto"
                            onClick={() => setShowProfile(true)}>
                            View Profile
                        </button>
                        <button
                            className="btn btn-outline-success mt-2"
                            onClick={() => navigate("/edit-worker-profile")}>
                            Edit Profile
                        </button>
                    </div>
                </div>
                {/* Daily Availability */}
                <div className="col-lg-4 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                        <div className="mb-3 fs-2">📅</div>
                        <h5 className="fw-bold">Daily Availability</h5>
                        <p className="text-muted">
                            Update your availability so farmers can find you for daily work.
                        </p>
                        <button
                            className="btn btn-success mt-auto"
                            onClick={() => setShowAvailability(true)}>

                            Update Availability
                        </button>
                    </div>
                </div>
                {/* View Requests */}
                <div className="col-lg-4 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                        <div className="mb-3 fs-2">📩</div>
                        <h5 className="fw-bold">Incoming Requests</h5>
                        <p className="text-muted">
                            View work requests from farmers and accept or reject them.
                        </p>
                        <button
                            className="btn btn-success mt-auto"
                            onClick={() => setShowRequests(true)}>
                            View Requests
                        </button>
                    </div>
                </div>
                {showProfile && (
                    <div
                        className="profile-modal-backdrop"
                        onClick={() => setShowProfile(false)}
                    >
                        <div
                            className="profile-modal"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header-custom">
                                <h5>My Worker Profile</h5>
                                <button
                                    className="close-btn"
                                    onClick={() => setShowProfile(false)}
                                >
                                    &times;
                                </button>
                            </div>

                            <div className="p-3">
                                {loading ? (
                                    <p>Loading profile...</p>
                                ) : error ? (
                                    <p className="text-danger">{error}</p>
                                ) : worker ? (
                                    <WorkerProfile worker={worker} />
                                ) : (
                                    <p>Profile not found.</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
                {showAvailability && (
                    <div
                        className="profile-modal-backdrop"
                        onClick={() => setShowAvailability(false)}
                    >
                        <div
                            className="profile-modal"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header-custom">
                                <h5>Manage Daily Availability</h5>
                                <button
                                    className="close-btn"
                                    onClick={() => setShowAvailability(false)}
                                >
                                    &times;
                                </button>
                            </div>

                            <AvailabilityCard />
                        </div>
                    </div>
                )}
                {showRequests && (
                    <div
                        className="profile-modal-backdrop"
                        onClick={() => setShowRequests(false)}
                    >
                        <div
                            className="profile-modal"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header-custom">
                                <h5>Incoming Work Requests</h5>
                                <button
                                    className="close-btn"
                                    onClick={() => setShowRequests(false)}
                                >
                                    &times;
                                </button>
                            </div>

                            <div className="p-3">
                                {requestLoading ? (
                                    <p>Loading requests...</p>
                                ) : requestError ? (
                                    <p className="text-danger">{requestError}</p>
                                ) : requests.length === 0 ? (
                                    <p>No work requests received yet.</p>
                                ) : (
                                    requests.map((request) => (
                                        <div
                                            className="card mb-3 shadow-sm"
                                            key={request.id}
                                        >
                                            <div className="card-body">
                                                <h5>{request.farmer_name}</h5>

                                                <p>
                                                    <strong>Phone:</strong> {request.farmer_phone}
                                                </p>

                                                <p>
                                                    <strong>Work:</strong> {request.work_description}
                                                </p>

                                                <p>
                                                    <strong>Offered Wage:</strong> ₹{request.offered_wage}
                                                </p>

                                                <p>
                                                    <strong>Work Date:</strong>{" "}
                                                    {request.work_date?.split("T")[0]}
                                                </p>

                                                <p>
                                                    <strong>Status:</strong> {request.status}
                                                </p>

                                                {request.status === "pending" && (
                                                    <div className="d-flex gap-2 mt-3">
                                                        <button
                                                            className="btn btn-success"
                                                            onClick={() => handleAcceptRequest(request.id)}
                                                        >
                                                            Accept
                                                        </button>

                                                        <button
                                                            className="btn btn-danger"
                                                            onClick={() => handleRejectRequest(request.id)}
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div>
    </div>

}
export default WorkerDashboard;